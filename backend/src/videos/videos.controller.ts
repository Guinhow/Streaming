import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { VideosService } from './videos.service';
import { CreateVideoDto } from './dto/create-video.dto';

@Controller('videos')
export class VideosController {
  constructor(private readonly videosService: VideosService) {}

  @Get()
  findAll(@Query('categoryId') categoryId?: number, @Query('genre') genre?: string) {
    return this.videosService.findAll({ categoryId: Number(categoryId), genre });
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.videosService.findOne(Number(id));
  }

  @Post()
  create(@Body() createVideoDto: CreateVideoDto) {
    return this.videosService.create(createVideoDto);
  }
}
