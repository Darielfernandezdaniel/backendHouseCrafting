import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { SitemapService } from './sitemap.service';

interface SitemapUrl {
  loc: string;
  changefreq: string;
  priority: number;
  lastmod?: Date | string;
}

@Controller()
export class SitemapController {
  private sitemapCache: string | null = null;
  private cacheTimestamp: number = 0;
  private readonly CACHE_TTL = 3600000;

  constructor(private readonly sitemapService: SitemapService) {}

  @Get('sitemap.xml')
  async getSitemap(@Res() res: Response) {
    try {
      const now = Date.now();
      if (this.sitemapCache && now - this.cacheTimestamp < this.CACHE_TTL) {
        res.header('Content-Type', 'application/xml');
        return res.send(this.sitemapCache);
      }

      const urls = await this.sitemapService.generateSitemapUrls();

      // Aplicar slugify a cada URL
      const slugifiedUrls = urls.map((url) => this.slugifyUrl(url));

      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${slugifiedUrls
  .map(
    (loc) => `  <url>
    <loc>${this.escapeXml(loc)}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`;

      this.sitemapCache = xml;
      this.cacheTimestamp = now;

      res.header('Content-Type', 'application/xml');
      res.send(xml);
    } catch (error) {
      console.error('Error generando sitemap:', error);
      res.status(500).send('Error generando sitemap');
    }
  }

  private slugifyUrl(url: string): string {
    const urlParts = url.split('/');
    const lastPart = urlParts[urlParts.length - 1];
    const slugified = this.slugify(lastPart);
    urlParts[urlParts.length - 1] = slugified;
    return urlParts.join('/');
  }

  private slugify(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }

  private escapeXml(text: string): string {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }
}
