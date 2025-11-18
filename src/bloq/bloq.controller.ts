import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import path from 'path';
import * as fs from 'fs/promises';
import { Throttle } from '@nestjs/throttler';

@Controller('bloq')
@Throttle({ default: { limit: 50, ttl: 60000 } })
export class BlogController {
  @Get(':tema/:title')
  async getArticule(
    @Param('tema') tema: string,
    @Param('title') title: string,
  ) {
    const filePath = path.join(
      process.cwd(),
      'src',
      'bloqDirectory',
      tema,
      'articulesUrls',
      `${title}.html`,
    );

    console.log('Tema recibido:', tema);
    console.log('Title recibido:', title);
    console.log('Ruta completa del archivo:', filePath); // <-- AÑADE ESTO
    console.log('process.cwd():', process.cwd()); // <-- Y ESTO

    try {
      const content = await fs.readFile(filePath, 'utf8');
      return content;
    } catch (error) {
      console.error('Error al leer archivo:', error); // <-- Y ESTO
      throw new NotFoundException('Articulo no encontrado');
    }
  }
}
