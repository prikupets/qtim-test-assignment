import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { AccessTokenService } from '../access-token/access-token.service';
import { SignInRequest, SignInResponse } from './sign-in.dto';
import { UserRepository } from '../../user/user.repository';
import { PasswordService } from '../password/password.service';
import { ConfigType } from '@nestjs/config';
import { authConfigFactory } from '../auth.config';

@Injectable()
export class SignInService {
  constructor(
    @Inject(authConfigFactory.KEY) private readonly authConfig: ConfigType<typeof authConfigFactory>,
    private readonly accessTokenService: AccessTokenService,
    private readonly userRepository: UserRepository,
    private readonly passwordService: PasswordService,
  ) {}

  async signIn({ email, password }: SignInRequest): Promise<SignInResponse> {
    const foundUser = await this.userRepository.findOneBy({ email });
    const isPasswordValid =
      foundUser && (await this.passwordService.comparePasswords(password, foundUser.passwordHash));

    if (!foundUser || !isPasswordValid) {
      throw new UnauthorizedException('Неверная почта или пароль');
    }

    return {
      accessToken: await this.accessTokenService.createToken({
        sub: foundUser.id,
        version: this.authConfig.accessToken.version,
      }),
    };
  }
}
