import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';

import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  // Public leaf analysis endpoint; accepts multipart/form-data with "image" field.
  @Post('analyze')
  @UseInterceptors(
    FileInterceptor('image', {
      storage: memoryStorage(),
      limits: { fileSize: 8 * 1024 * 1024 }, // 8MB cap
    }),
  )
  async analyze(@UploadedFile() image: Express.Multer.File) {
    if (!image) {
      throw new BadRequestException(
        'No image file received. Attach it under the "image" field.',
      );
    }
    return this.aiService.analyzeImage(image);
  }
}
