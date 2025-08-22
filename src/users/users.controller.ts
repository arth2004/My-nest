import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import {Request as ExpressRequest} from 'express'
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/users.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private userServices: UsersService) {}

  // Public - get all users (optional: can protect later)
  @Get()
  findAll() {
    return this.userServices.findAll();
  }

  // Public - get one user
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.userServices.findOne(id);
  }

  // Protected - update own profile
  @Patch('me')
  @UseGuards(JwtAuthGuard)
  updateMe(@Request() req, @Body() updateUserDto: UpdateUserDto) {
    return this.userServices.updateUser(req.user.userId, updateUserDto);
  }

  // Protected - delete own account
  @Delete('me')
  @UseGuards(JwtAuthGuard)
  removeMe(@Request() req): Promise<void> {
    return this.userServices.remove(req.user.userId);
  }

  // Public - get posts of a user
  @Get(':id/posts')
  findPosts(@Param('id', ParseIntPipe) id: number) {
    return this.userServices.findPosts(id);
  }
}
