import { Module } from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { TodosController } from './todos.controller.js';
import { TodosService } from './todos.service.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [TodosController],
  providers: [TodosService],
})
export class TodosModule {}
