import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy as JwtStrategy } from 'passport-jwt';
import { ACCESS_TOKEN_STRATEGY_NAME } from './access-token.constants';
import { authConfigFactory } from '../auth.config';
import { AccessTokenPayload } from './access-token.payload';
import { UserEntity } from '../../user/user.entity';
import { AccessTokenService } from './access-token.service';

@Injectable()
export class AccessTokenStrategy extends PassportStrategy(JwtStrategy, ACCESS_TOKEN_STRATEGY_NAME) {
  constructor(
    @Inject(authConfigFactory.KEY) authConfig: ConfigType<typeof authConfigFactory>,
    private readonly accessTokenService: AccessTokenService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: authConfig.accessToken.secret,
      ignoreExpiration: false,
    });
  }

  async validate(payload: AccessTokenPayload): Promise<UserEntity> {
    return this.accessTokenService.validatePayload(payload);
  }
}
