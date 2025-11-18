import { ForbiddenException, Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class OriginCheckMiddleWare implements NestMiddleware {
  use(req: any, res: any, next: (error?: any) => void) {
    const allowedOrigins = [
      'http://localhost:4200',
      'http://housecrafting.es',
      'https://housecrafting.es',
    ];
    const origin = req.headers.origin || req.headers.referer;

    if (origin && !allowedOrigins.some((o) => origin.startsWith(o))) {
      throw new ForbiddenException('origen no permitido');
    }

    next();
  }
}
