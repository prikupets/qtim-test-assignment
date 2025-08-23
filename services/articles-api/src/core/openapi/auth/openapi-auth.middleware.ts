import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';

@Injectable()
export class OpenApiAuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: () => void) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Demo App OpenAPI Auth"');
    next();
  }
}
