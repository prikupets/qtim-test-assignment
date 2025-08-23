import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { authConfigFactory } from '../auth.config';
import { JwtService } from '@nestjs/jwt';
import { AccessTokenPayload } from './access-token.payload';
import { UserEntity } from '../../user/user.entity';
import { UserRepository } from '../../user/user.repository';

@Injectable()
export class AccessTokenService {
  constructor(
    @Inject(authConfigFactory.KEY) private readonly authConfig: ConfigType<typeof authConfigFactory>,
    private readonly jwtService: JwtService,
    private readonly userRepository: UserRepository,
  ) {}

  async createToken(payload: AccessTokenPayload): Promise<string> {
    return this.jwtService.signAsync(payload, {
      secret: this.authConfig.accessToken.secret,
      expiresIn: this.authConfig.accessToken.expiresIn,
    });
  }

  async validatePayload({ sub, version }: AccessTokenPayload): Promise<UserEntity> {
    const user = await this.userRepository.findOneBy({ id: sub });

    if (!user) {
      throw new UnauthorizedException('Пользователь не найден');
    }

    if (version !== this.authConfig.accessToken.version) {
      throw new UnauthorizedException('Версия токена устарела, повторите вход');
    }

    return { ...user };
  }
}
