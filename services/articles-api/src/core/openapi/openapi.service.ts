import { INestApplication, Inject, Injectable, StreamableFile } from '@nestjs/common';
import { DocumentBuilder, OpenAPIObject, SwaggerModule } from '@nestjs/swagger';
import { patchNestjsSwagger } from '@anatine/zod-nestjs';
import { createReadStream } from 'node:fs';
import { ConfigType } from '@nestjs/config';
import path from 'path';
import { openApiConfigFactory } from './openapi.config';
import { appConfigFactory } from '../../app.config';
import { ACCESS_TOKEN_STRATEGY_NAME } from '../../domain/auth/access-token/access-token.constants';

@Injectable()
export class OpenApiService {
  private cachedDocument: OpenAPIObject | null = null;

  constructor(
    @Inject(appConfigFactory.KEY) private appConfig: ConfigType<typeof appConfigFactory>,
    @Inject(openApiConfigFactory.KEY) private openApiConfig: ConfigType<typeof openApiConfigFactory>,
  ) {}

  public getRedocHtml(): StreamableFile {
    const redocHtmlPath = path.join(process.cwd(), 'resources', 'redoc', 'redoc.html');
    return new StreamableFile(createReadStream(redocHtmlPath));
  }

  public getOpenApiDocument(): OpenAPIObject {
    return this.cachedDocument!;
  }

  public createOpenApiDocument(app: INestApplication) {
    patchNestjsSwagger();

    const documentOptions = new DocumentBuilder()
      .setTitle(this.openApiConfig.title)
      .setDescription(this.openApiConfig.description)
      .setVersion(this.appConfig.version)
      .addBearerAuth({ type: 'http' }, ACCESS_TOKEN_STRATEGY_NAME)
      .build();

    this.cachedDocument = SwaggerModule.createDocument(app, documentOptions, {
      ignoreGlobalPrefix: false,
      operationIdFactory: (controllerKey, methodKey) => `${controllerKey}_${methodKey}`,
    });
  }
}
