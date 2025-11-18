import { Injectable, NotFoundException } from '@nestjs/common';
import path from 'path';
import * as fs from 'fs/promises';

@Injectable()
export class BlogService {
  async getArticule(tema: string, title: string) {
    const filePath = path.join(
      process.cwd(),
      'src',
      'bloqDirectory',
      tema,
      'articulesUrls',
      `${title}.html`,
    );

    try {
      const content = await fs.readFile(filePath, 'utf8');
      return content;
    } catch {
      throw new NotFoundException('Articulo no encontrado');
    }
  }
}
