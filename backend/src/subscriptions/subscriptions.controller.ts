import { Controller, Post, Get, UseGuards, Request, Param } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('subscriptions')
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Post('start')
  startSubscription(@Request() req: { user: { userId: string } }) {
    return this.subscriptionsService.createSubscription(req.user.userId);
  }

  @Get('my')
  getMySubscriptions(@Request() req: { user: { userId: string } }) {
    return this.subscriptionsService.getUserSubscriptions(req.user.userId);
  }

  @Get('active')
  getActiveSubscription(@Request() req: { user: { userId: string } }) {
    return this.subscriptionsService.getActiveSubscription(req.user.userId);
  }

  @Roles('SUPER_ADMIN', 'ADMIN')
  @Get('all')
  getAllSubscriptions() {
    return this.subscriptionsService.getAllActiveSubscriptions();
  }

  @Get(':id/report')
  getReport(@Param('id') id: string, @Request() req: { user: { userId: string } }) {
    return this.subscriptionsService.getSubscriptionReport(id, req.user.userId);
  }

  @Roles('SUPER_ADMIN', 'ADMIN')
  @Post(':id/expire')
  expireSubscription(@Param('id') id: string) {
    return this.subscriptionsService.expireSubscription(id);
  }
}
