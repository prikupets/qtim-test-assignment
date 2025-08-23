import { Controller, Get, Header, StreamableFile } from '@nestjs/common';
import { ApiTags, OpenAPIObject } from '@nestjs/swagger';
import { OpenApiService } from './openapi.service';

@ApiTags('OpenAPI')
@Controller('openapi')
export class OpenApiController {
  constructor(private readonly openApiService: OpenApiService) {}

  @Header('Content-Type', 'text/html; charset=utf-8')
  @Header('Content-Disposition', 'inline')
  @Get('redoc')
  getRedoc(): StreamableFile {
    return this.openApiService.getRedocHtml();
  }

  @Get('openapi.json')
  getOpenApiDocument(): OpenAPIObject {
    return this.openApiService.getOpenApiDocument();
  }
}
