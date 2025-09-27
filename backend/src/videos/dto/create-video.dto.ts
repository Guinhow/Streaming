export class CreateVideoDto {
  title: string;
  description: string;
  url: string;
  thumbnail?: string;
  genre?: string;
  categoryId?: number;
}
