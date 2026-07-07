import { PrismaService } from '../prisma/prisma.service';
export declare class TasksService {
    private prisma;
    constructor(prisma: PrismaService);
    createTask(data: {
        title: string;
        description: string;
        dueDate: Date;
    }): Promise<{
        id: string;
        title: string;
        description: string;
        dueDate: Date;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getAllTasks(): Promise<({
        assignments: ({
            subscription: {
                user: {
                    email: string;
                    name: string | null;
                };
            } & {
                id: string;
                userId: string;
                startDate: Date;
                endDate: Date;
                status: string;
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
        title: string;
        description: string;
        dueDate: Date;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    assignTaskToSubscription(taskId: string, subscriptionId: string): Promise<{
        id: string;
        taskId: string;
        subscriptionId: string;
        status: string;
        mediaUrl: string | null;
        notes: string | null;
        completedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    submitTaskAssignment(assignmentId: string, data: {
        mediaUrl?: string;
        notes?: string;
    }): Promise<{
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
    }>;
    completeTaskAssignment(assignmentId: string): Promise<{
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
    }>;
    getMyAssignments(subscriptionId: string): Promise<({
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
    })[]>;
}
