import { TasksService } from './tasks.service';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    createTask(body: {
        title: string;
        description: string;
        dueDate: string;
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
    assignTask(taskId: string, subId: string): Promise<{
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
    submitAssignment(assignmentId: string, body: {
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
    completeAssignment(assignmentId: string): Promise<{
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
