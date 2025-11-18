import { Module } from '@nestjs/common';
import { BlogService } from './bloq.service';
import { BlogController } from './bloq.controller';

@Module({
  controllers: [BlogController],
  providers: [BlogService],
})
export class BloqModule {}
