import { Injectable } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';

@Injectable()
export class SitemapService {
  private readonly baseUrl = 'https://www.tusitio.com/bloq';
  private readonly temas = [
    'construccion',
    'electricidad',
    'pintura',
    'plomeria',
    'tasacion',
  ];

  async generateSitemapUrls(): Promise<string[]> {
    const urls: string[] = [];

    for (const tema of this.temas) {
      const dirPath = path.join(
        process.cwd(),
        'src',
        'bloqDirectory',
        tema,
        'articulesUrls',
      );

      try {
        const files = await fs.readdir(dirPath);

        files
          .filter((f) => f.toLowerCase().endsWith('.html'))
          .forEach((file) => {
            const title = file.replace('.html', '');
            urls.push(`${this.baseUrl}/${tema}/${title}`);
          });
      } catch (err) {
        console.warn(`No se pudo leer la carpeta de ${tema}:`, err);
      }
    }

    const staticRoutes = [
      'https://www.tusitio.com/home',
      'https://www.tusitio.com/albanileria',
      'https://www.tusitio.com/electricidad',
      'https://www.tusitio.com/pintura',
      'https://www.tusitio.com/plomeria',
      'https://www.tusitio.com/tasacion',
      'https://www.tusitio.com/bloq',
      'https://www.tusitio.com/bloqConstruccion',
      'https://www.tusitio.com/bloqElectricidad',
      'https://www.tusitio.com/bloqPintura',
      'https://www.tusitio.com/bloqPlomeria',
      'https://www.tusitio.com/bloqTasacion',
    ];

    return Array.from(new Set([...staticRoutes, ...urls]));
  }
}
