import { IsEnum, IsOptional } from 'class-validator';
import { TaskStatus } from '../../../generated/prisma/enums.js';

export class FindTasksQueryDto {
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;
}
