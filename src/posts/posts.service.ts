import { Injectable, NotFoundException } from '@nestjs/common';
// import { Posts } from './post.interface';
import { CreatePostDto } from './dto/posts.dto';
import { UpdatePostDto } from './dto/update-posts.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Posts } from './post.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/user.entity';

@Injectable()
export class PostsService { 
  // private posts:Posts[] = [];
  // private idCounter =1;

  constructor(
    @InjectRepository(Posts) private postRepo: Repository<Posts>,
    @InjectRepository(User) private userRepo: Repository<User>,
  ) {}

  async create(createPostDto: CreatePostDto): Promise<Posts> {
    const { userId, ...postData } = createPostDto;
    const user = await this.userRepo.findOneBy({ id: userId });
    if (!user) throw new NotFoundException('User not found');
    const post = this.postRepo.create({
      ...postData,
      user, //  link relation
    });
    return await this.postRepo.save(post);
  }

  async findAll(): Promise<Posts[]> {
    return await this.postRepo.find();
  }

  async findOne(id: number): Promise<Posts> {
    const post = await this.postRepo.findOneBy({ id });
    if (!post) throw new NotFoundException('Post Not Found');
    return post;
  }
  async update(id: number, updatePostDto: UpdatePostDto): Promise<Posts> {
    const post = await this.postRepo.findOneBy({ id });
    if (!post) throw new NotFoundException('Post Not Found');
    Object.assign(post, updatePostDto);
    return this.postRepo.save(post);
  }
  async remove(id: number): Promise<void> {
    const post = await this.postRepo.findOneBy({ id });
    if (!post) throw new NotFoundException('Post Not Found');
    await this.postRepo.delete(id);
  }
  async findByUser(userId: number) {
    return this.postRepo.find({
      where: { userId },
      relations: ['user'],
    });
  }
}
