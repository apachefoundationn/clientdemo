import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async createTask(data: { title: string; description: string; dueDate: Date }) {
    return this.prisma.task.create({
      data,
    });
  }

  async getAllTasks() {
    return this.prisma.task.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        assignments: {
          include: {
            subscription: {
              include: { user: { select: { email: true, name: true } } },
            },
          },
        },
      },
    });
  }

  async assignTaskToSubscription(taskId: string, subscriptionId: string) {
    const existing = await this.prisma.taskAssignment.findFirst({
      where: { taskId, subscriptionId },
    });
    if (existing) {
      return existing;
    }

    return this.prisma.taskAssignment.create({
      data: {
        taskId,
        subscriptionId,
        status: 'PENDING',
      },
      include: { task: true },
    });
  }

  async submitTaskAssignment(
    assignmentId: string,
    data: { mediaUrl?: string; notes?: string },
  ) {
    const assignment = await this.prisma.taskAssignment.findUnique({
      where: { id: assignmentId },
    });
    if (!assignment) {
      throw new NotFoundException('Assignment not found');
    }

    return this.prisma.taskAssignment.update({
      where: { id: assignmentId },
      data: {
        status: 'COMPLETED',
        mediaUrl: data.mediaUrl,
        notes: data.notes,
        completedAt: new Date(),
      },
      include: { task: true },
    });
  }

  async completeTaskAssignment(assignmentId: string) {
    return this.prisma.taskAssignment.update({
      where: { id: assignmentId },
      data: {
        status: 'COMPLETED',
        completedAt: new Date(),
      },
      include: { task: true },
    });
  }

  async getMyAssignments(subscriptionId: string) {
    return this.prisma.taskAssignment.findMany({
      where: { subscriptionId },
      include: { task: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
