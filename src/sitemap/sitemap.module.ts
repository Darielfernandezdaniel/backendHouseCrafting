import { Module } from '@nestjs/common';
import { SitemapService } from './sitemap.service';
import { SitemapController } from './sitemap.controller';

@Module({
  providers: [SitemapService],
  controllers: [SitemapController],
  exports: [SitemapService], // opcional si otro módulo lo usa
})
export class SitemapModule {}
