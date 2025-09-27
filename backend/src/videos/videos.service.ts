import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Video } from './video.entity';
import { CreateVideoDto } from './dto/create-video.dto';
import { Category } from '../categories/category.entity';

@Injectable()
export class VideosService {
  constructor(
    @InjectRepository(Video)
    private videosRepository: Repository<Video>,
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
  ) {}

  findAll(filters?: { categoryId?: number; genre?: string }) {
    const query = this.videosRepository.createQueryBuilder('video')
      .leftJoinAndSelect('video.category', 'category');

    if (filters?.categoryId) {
      query.andWhere('video.category_id = :categoryId', { categoryId: filters.categoryId });
    }

    if (filters?.genre) {
      query.andWhere('video.genre = :genre', { genre: filters.genre });
    }

    return query.getMany();
  }

  findOne(id: number) {
    return this.videosRepository.findOne({
      where: { id },
      relations: ['category'],
    });
  }

    async create(createVideoDto: CreateVideoDto) {
    let category: Category | null = null;
    if (createVideoDto.categoryId) {
        category = await this.categoriesRepository.findOne({ where: { id: createVideoDto.categoryId } });
    }

    const video = this.videosRepository.create({
        title: createVideoDto.title,
        description: createVideoDto.description,
        url: createVideoDto.url,
        thumbnail: createVideoDto.thumbnail,
        genre: createVideoDto.genre,
        category: category ?? undefined, 
    });

    return this.videosRepository.save(video);
    }
}
