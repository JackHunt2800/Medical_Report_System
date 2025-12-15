import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schema/user.schema';
import { Model } from 'mongoose';
import { Role } from 'src/common/enums/role.enum';
import * as bcrypt from 'bcrypt';
import { GetUsersDto } from './dto/Get-users.dto';
import { ObjectId } from 'mongodb';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  createPatient(dto) {
    return this.userModel.create({
      ...dto,
      role: Role.Patient,
    });
  }

  async createDoctor(dto) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    dto.password = await bcrypt.hash(dto.password, 10);
    return this.userModel.create({
      ...dto,
      role: Role.Doctor,
    });
  }

  async createAdmin() {
    const pwd = 'admin123';
    const userName = 'admin';
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const hashedPwd = await bcrypt.hash(pwd, 10);
    return this.userModel.create({
      userName,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      password: hashedPwd,
      role: Role.Admin,
    });
  }

  async findOneByName(userName: string): Promise<User | null> {
    return this.userModel.findOne({ userName }).exec();
  }

  async findAll(): Promise<GetUsersDto[]> {
    const users = await this.userModel.find({}).exec();
    return users.map((user) => ({
      _id: user._id.toString(),
      userName: user.userName,
      role: user.role,
    }));
  }

  async removeUser(id: string): Promise<User | null> {
    return this.userModel.findByIdAndDelete(id).exec();
  }
}
