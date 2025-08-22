import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/posts.dto';
import { UpdatePostDto } from './dto/update-posts.dto';
import { Posts } from './post.entity';

@Controller('posts')
export class PostsController {
  constructor(private readonly postService: PostsService) {}

  @Post()
  create(@Body() dto: CreatePostDto): Promise<Posts> {
    return this.postService.create(dto);
  }
  @Get()
  findAll(): Promise<Posts[]> {
    return this.postService.findAll();
  }
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Posts> {
    return this.postService.findOne(id);
  }
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePostDto,
  ): Promise<Posts> {
    return this.postService.update(id, dto);
  }
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.postService.remove(id);
  }
  @Get()
  findByUser(@Query('userId', ParseIntPipe) userId?: number) {
    if (userId) return this.postService.findByUser(userId);
    return this.postService.findAll();
  }
}
