import { SubscriptionsService } from './subscriptions.service';
export declare class SubscriptionsController {
    private readonly subscriptionsService;
    constructor(subscriptionsService: SubscriptionsService);
    startSubscription(req: {
        user: {
            userId: string;
        };
    }): Promise<{
        id: string;
        userId: string;
        startDate: Date;
        endDate: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getMySubscriptions(req: {
        user: {
            userId: string;
        };
    }): Promise<({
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
    getActiveSubscription(req: {
        user: {
            userId: string;
        };
    }): Promise<({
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
    getAllSubscriptions(): Promise<({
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
    getReport(id: string, req: {
        user: {
            userId: string;
        };
    }): Promise<{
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
    expireSubscription(id: string): Promise<{
        id: string;
        userId: string;
        startDate: Date;
        endDate: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
