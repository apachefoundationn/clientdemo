import { PrismaService } from '../prisma/prisma.service';
export declare class SubscriptionsService {
    private prisma;
    constructor(prisma: PrismaService);
    createSubscription(userId: string): Promise<{
        id: string;
        userId: string;
        startDate: Date;
        endDate: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getUserSubscriptions(userId: string): Promise<({
        tasks: ({
            task: {
                id: string;
                title: string;
                description: string;
                dueDate: Date;
                createdAt: Date;
                updatedAt: Date;
            };
        } & {
            id: string;
            taskId: string;
            subscriptionId: string;
            status: string;
            mediaUrl: string | null;
            notes: string | null;
            completedAt: Date | null;
            createdAt: Date;
            updatedAt: Date;
        })[];
    } & {
        id: string;
        userId: string;
        startDate: Date;
        endDate: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    getActiveSubscription(userId: string): Promise<({
        tasks: ({
            task: {
                id: string;
                title: string;
                description: string;
                dueDate: Date;
                createdAt: Date;
                updatedAt: Date;
            };
        } & {
            id: string;
            taskId: string;
            subscriptionId: string;
            status: string;
            mediaUrl: string | null;
            notes: string | null;
            completedAt: Date | null;
            createdAt: Date;
            updatedAt: Date;
        })[];
    } & {
        id: string;
        userId: string;
        startDate: Date;
        endDate: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }) | null>;
    getAllActiveSubscriptions(): Promise<({
        user: {
            id: string;
            email: string;
            name: string | null;
        };
        tasks: ({
            task: {
                id: string;
                title: string;
                description: string;
                dueDate: Date;
                createdAt: Date;
                updatedAt: Date;
            };
        } & {
            id: string;
            taskId: string;
            subscriptionId: string;
            status: string;
            mediaUrl: string | null;
            notes: string | null;
            completedAt: Date | null;
            createdAt: Date;
            updatedAt: Date;
        })[];
    } & {
        id: string;
        userId: string;
        startDate: Date;
        endDate: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    expireSubscription(subscriptionId: string): Promise<{
        id: string;
        userId: string;
        startDate: Date;
        endDate: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getSubscriptionReport(subscriptionId: string, userId: string): Promise<{
        subscription: {
            id: string;
            startDate: Date;
            endDate: Date;
            status: string;
        };
        user: {
            id: string;
            email: string;
            name: string | null;
        };
        summary: {
            totalTasks: number;
            completedTasks: number;
            pendingTasks: number;
            completionRate: number;
        };
        tasks: {
            id: string;
            title: string;
            description: string;
            dueDate: Date;
            status: string;
            mediaUrl: string | null;
            notes: string | null;
            completedAt: Date | null;
        }[];
        generatedAt: Date;
    }>;
}
