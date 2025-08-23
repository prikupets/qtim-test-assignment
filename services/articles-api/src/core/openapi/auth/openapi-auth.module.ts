import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { openApiConfigFactory } from '../openapi.config';
import { OpenApiAuthMiddleware } from './openapi-auth.middleware';
import { OpenApiAuthStrategy } from './openapi-auth.strategy';

@Module({
  imports: [
    ConfigModule.forRoot({ load: [openApiConfigFactory] }),
    PassportModule.register({ defaultStrategy: 'basic', session: false }),
  ],
  providers: [OpenApiAuthStrategy, OpenApiAuthMiddleware],
})
export class OpenApiAuthModule {}
