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
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let TasksService = class TasksService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createTask(data) {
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
    async assignTaskToSubscription(taskId, subscriptionId) {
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
    async submitTaskAssignment(assignmentId, data) {
        const assignment = await this.prisma.taskAssignment.findUnique({
            where: { id: assignmentId },
        });
        if (!assignment) {
            throw new common_1.NotFoundException('Assignment not found');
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
    async completeTaskAssignment(assignmentId) {
        return this.prisma.taskAssignment.update({
            where: { id: assignmentId },
            data: {
                status: 'COMPLETED',
                completedAt: new Date(),
            },
            include: { task: true },
        });
    }
    async getMyAssignments(subscriptionId) {
        return this.prisma.taskAssignment.findMany({
            where: { subscriptionId },
            include: { task: true },
            orderBy: { createdAt: 'desc' },
        });
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TasksService);
//# sourceMappingURL=tasks.service.js.map