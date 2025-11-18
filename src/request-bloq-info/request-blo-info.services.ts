import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';

@Injectable()
export class RequestBloqInfoService {
  async getArticles(tema: string, page: number = 1, pageSize: number = 12) {
    const dirPath = path.join(
      process.cwd(),
      'src',
      'bloqDirectory',
      tema,
      'jsonData',
    );
    page = Math.max(1, page);

    try {
      // Leer archivos del directorio
      const allFiles = await fs.readdir(dirPath);

      // Filtrar archivos JSON
      const files = allFiles.filter((f) => f.toLowerCase().endsWith('.json'));

      // Ordenar por número
      const sortedFiles = files.sort((a, b) => {
        const numA = parseInt(a.match(/\d+/)?.[0] || '0');
        const numB = parseInt(b.match(/\d+/)?.[0] || '0');
        return numA - numB;
      });
      // console.log('Archivos ordenados:', sortedFiles);

      // Paginación
      const startIndex = (page - 1) * pageSize;
      const endIndex = startIndex + pageSize;
      const pagedFiles = sortedFiles.slice(startIndex, endIndex);

      // Leer y parsear archivos
      const articles = await Promise.all(
        pagedFiles.map(async (file) => {
          const filePath = path.join(dirPath, file);
          // console.log('Leyendo archivo:', filePath);
          const content = await fs.readFile(filePath, 'utf-8');
          // console.log('Contenido crudo:', content);
          try {
            const json = JSON.parse(content);
            // console.log('JSON parseado:', json);
            return {
              id: json.id,
              title: json.title,
              summary: json.summary,
              tema: json.tema,
            };
          } catch (parseError) {
            console.error('Error al parsear JSON en', file, parseError);
            return null;
          }
        }),
      );

      const validArticles = articles.filter(Boolean);
      console.log('Artículos válidos obtenidos:', validArticles);

      const response = {
        data: validArticles,
        pagination: {
          hasMore: endIndex < sortedFiles.length,
        },
      };
      // console.log('Respuesta final que se devolverá:', response);

      return response;
    } catch (error) {
      // console.error('Error en getArticles():', error);
      if (error.code === 'ENOENT') {
        throw new NotFoundException(
          `No se encontró el directorio para: ${tema}`,
        );
      }
      throw error;
    }
  }
}
