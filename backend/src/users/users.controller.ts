import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { Role } from 'src/common/enums/role.enum';
import { Roles } from 'src/common/decorators/roles.decorator';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { User } from './schema/user.schema';
import { GetUsersDto } from './dto/Get-users.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('/username/:userName')
  findOne(@Param('userName') userName: string) {
    return this.usersService.findOneByName(userName);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.Admin)
  @Get('all')
  findAll(): Promise<GetUsersDto[]> {
    return this.usersService.findAll();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.Admin)
  @Post('add-doctor')
  createDoctor(@Body() dto: CreateDoctorDto) {
    return this.usersService.createDoctor(dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.Admin)
  @Post('add-patient')
  createPatient(@Body() dto: CreateDoctorDto) {
    return this.usersService.createPatient(dto);
  }

  @Post('add-admin')
  createAdmin() {
    return this.usersService.createAdmin();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.Admin)
  @Delete('/remove/:id')
  removeUser(@Param('id') id: string) {
    return this.usersService.removeUser(id);
  }
}
