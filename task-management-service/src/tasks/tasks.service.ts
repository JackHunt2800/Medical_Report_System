import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Task, TaskDocument } from './schemas/task.schema';
import { Model } from 'mongoose';
import { CreateTaskDto } from './dto/CreateTask.Dto';

@Injectable()
export class TasksService {
  constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) {}

  async createUploadTask(dto: CreateTaskDto, user) {
    console.log('user', user);
    return this.taskModel.create({
      ...dto,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
      performedBy: user.userId,
      type: 'IMAGE_UPLOAD',
    });
  }

  async createDiagnosisTask(dto: CreateTaskDto, user) {
    return this.taskModel.create({
      ...dto,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
      performedBy: user.userId,
      type: 'DIAGNOSIS_CREATION',
    });
  }

  async confirmDiagnosis(dto: CreateTaskDto, user) {
    return this.taskModel.create({
      ...dto,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
      performedBy: user.userId,
      type: 'DIAGNOSIS_CONFIRMATION',
    });
  }

  async calcCost(
    patientId: string,
  ): Promise<{ totalCost: number; breakdown: any }> {
    const tasks = await this.taskModel.find({ patientId }).exec();

    if (!tasks.length) {
      throw new NotFoundException('No tasks found for this patient');
    }

    // Cost rules
    const costMap = {
      IMAGE_UPLOAD: 10,
      DIAGNOSIS_CREATED: 50,
      DIAGNOSIS_CONFIRMED: 20,
    };

    let totalCost = 0;
    const breakdown = {};

    for (const task of tasks) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      const typeCost = costMap[task.type] || 0;
      totalCost += typeCost;

      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      breakdown[task.type] = (breakdown[task.type] || 0) + typeCost;
    }

    return {
      totalCost,
      breakdown,
    };
  }

  async getTasks(): Promise<Task[]> {
    return this.taskModel.find().sort({ timestamp: -1 }).exec();
  }
}
