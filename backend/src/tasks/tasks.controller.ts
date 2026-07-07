import { Controller, Post, Get, Body, UseGuards, Param, Patch } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Roles('SUPER_ADMIN', 'ADMIN')
  @Post()
  createTask(@Body() body: { title: string; description: string; dueDate: string }) {
    return this.tasksService.createTask({
      ...body,
      dueDate: new Date(body.dueDate),
    });
  }

  @Roles('SUPER_ADMIN', 'ADMIN')
  @Get()
  getAllTasks() {
    return this.tasksService.getAllTasks();
  }

  @Roles('SUPER_ADMIN', 'ADMIN')
  @Post(':taskId/assign/:subscriptionId')
  assignTask(@Param('taskId') taskId: string, @Param('subscriptionId') subId: string) {
    return this.tasksService.assignTaskToSubscription(taskId, subId);
  }

  @Patch('assignments/:assignmentId/submit')
  submitAssignment(
    @Param('assignmentId') assignmentId: string,
    @Body() body: { mediaUrl?: string; notes?: string },
  ) {
    return this.tasksService.submitTaskAssignment(assignmentId, body);
  }

  @Patch('assignments/:assignmentId/complete')
  completeAssignment(@Param('assignmentId') assignmentId: string) {
    return this.tasksService.completeTaskAssignment(assignmentId);
  }

  @Get('assignments/subscription/:subscriptionId')
  getMyAssignments(@Param('subscriptionId') subscriptionId: string) {
    return this.tasksService.getMyAssignments(subscriptionId);
  }
}
