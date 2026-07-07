import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SubscriptionsService {
  constructor(private prisma: PrismaService) {}

  async createSubscription(userId: string) {
    const existing = await this.prisma.subscription.findFirst({
      where: { userId, status: 'ACTIVE' },
    });
    if (existing) {
      return existing;
    }

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + 30);

    return this.prisma.subscription.create({
      data: {
        userId,
        startDate,
        endDate,
        status: 'ACTIVE',
      },
    });
  }

  async getUserSubscriptions(userId: string) {
    return this.prisma.subscription.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        tasks: {
          include: { task: true },
        },
      },
    });
  }

  async getActiveSubscription(userId: string) {
    const subscription = await this.prisma.subscription.findFirst({
      where: { userId, status: 'ACTIVE' },
      include: {
        tasks: {
          include: { task: true },
        },
      },
    });

    if (subscription && new Date() > subscription.endDate) {
      return this.prisma.subscription.update({
        where: { id: subscription.id },
        data: { status: 'EXPIRED' },
        include: {
          tasks: { include: { task: true } },
        },
      });
    }

    return subscription;
  }

  async getAllActiveSubscriptions() {
    return this.prisma.subscription.findMany({
      where: { status: 'ACTIVE' },
      include: {
        user: { select: { id: true, email: true, name: true } },
        tasks: { include: { task: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async expireSubscription(subscriptionId: string) {
    return this.prisma.subscription.update({
      where: { id: subscriptionId },
      data: { status: 'EXPIRED' },
    });
  }

  async getSubscriptionReport(subscriptionId: string, userId: string) {
    const subscription = await this.prisma.subscription.findUnique({
      where: { id: subscriptionId },
      include: {
        user: { select: { id: true, email: true, name: true } },
        tasks: {
          include: { task: true },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!subscription) {
      throw new NotFoundException('Subscription not found');
    }

    if (subscription.userId !== userId) {
      throw new NotFoundException('Subscription not found');
    }

    const total = subscription.tasks.length;
    const completed = subscription.tasks.filter((t) => t.status === 'COMPLETED').length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    const isExpired = subscription.status === 'EXPIRED' || new Date() > subscription.endDate;

    return {
      subscription: {
        id: subscription.id,
        startDate: subscription.startDate,
        endDate: subscription.endDate,
        status: isExpired ? 'EXPIRED' : subscription.status,
      },
      user: subscription.user,
      summary: {
        totalTasks: total,
        completedTasks: completed,
        pendingTasks: pending,
        completionRate,
      },
      tasks: subscription.tasks.map((a) => ({
        id: a.id,
        title: a.task.title,
        description: a.task.description,
        dueDate: a.task.dueDate,
        status: a.status,
        mediaUrl: a.mediaUrl,
        notes: a.notes,
        completedAt: a.completedAt,
      })),
      generatedAt: new Date(),
    };
  }
}
