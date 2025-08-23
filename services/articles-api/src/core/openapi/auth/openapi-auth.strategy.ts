import { ConfigType } from '@nestjs/config';
import { BasicStrategy } from 'passport-http';
import { PassportStrategy } from '@nestjs/passport';
import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { openApiConfigFactory } from '../openapi.config';

@Injectable()
export class OpenApiAuthStrategy extends PassportStrategy(BasicStrategy) {
  constructor(@Inject(openApiConfigFactory.KEY) private openApiConfig: ConfigType<typeof openApiConfigFactory>) {
    super();
  }

  validate(username: string, password: string): boolean {
    if (username === this.openApiConfig.auth.username && password === this.openApiConfig.auth.password) {
      return true;
    }

    throw new UnauthorizedException('Неверный логин или пароль');
  }
}
