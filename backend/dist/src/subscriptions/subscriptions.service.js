"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriptionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SubscriptionsService = class SubscriptionsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createSubscription(userId) {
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
    async getUserSubscriptions(userId) {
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
    async getActiveSubscription(userId) {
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
    async expireSubscription(subscriptionId) {
        return this.prisma.subscription.update({
            where: { id: subscriptionId },
            data: { status: 'EXPIRED' },
        });
    }
    async getSubscriptionReport(subscriptionId, userId) {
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
            throw new common_1.NotFoundException('Subscription not found');
        }
        if (subscription.userId !== userId) {
            throw new common_1.NotFoundException('Subscription not found');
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
};
exports.SubscriptionsService = SubscriptionsService;
exports.SubscriptionsService = SubscriptionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SubscriptionsService);
//# sourceMappingURL=subscriptions.service.js.map