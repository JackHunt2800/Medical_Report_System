import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/CreateTask.Dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post('create-scan')
  createUpload(@Body() dto: CreateTaskDto, @Req() req) {
    return this.tasksService.createUploadTask(dto, req.user);
  }

  @Post('create-diagnosis')
  createDiagnosis(@Body() dto: CreateTaskDto, @Req() req) {
    return this.tasksService.createDiagnosisTask(dto, req.user);
  }

  @Post('confirm')
  confirm(@Body() dto: CreateTaskDto, @Req() req) {
    return this.tasksService.confirmDiagnosis(dto, req.user);
  }

  @Get('calc-cost/:patientId')
  calcCost(@Param('patientId') patientId: string) {
    return this.tasksService.calcCost(patientId);
  }

  @Get('/all')
  getAllTasks() {
    return this.tasksService.getTasks();
  }
}
