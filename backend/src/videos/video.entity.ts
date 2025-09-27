import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Category } from '../categories/category.entity';

@Entity('videos')
export class Video {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column()
  url: string;

  @Column({ nullable: true })
  thumbnail: string;

  @Column({ nullable: true })
  genre: string;

  @ManyToOne(() => Category, category => category.videos, { nullable: true })
  @JoinColumn({ name: 'category_id' })
  category?: Category;
}
