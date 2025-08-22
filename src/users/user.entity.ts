// Sql table Users
import { Posts } from 'src/posts/post.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('user')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  age?: number;

  @Column({ select: false }) // hides password by default
  password: string;

  @OneToMany(() => Posts, (post) => post.user)
  posts: Posts[];
}
