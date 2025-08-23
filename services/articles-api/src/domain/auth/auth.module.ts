import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { authConfigFactory } from './auth.config';
import { ConfigType } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { ACCESS_TOKEN_STRATEGY_NAME } from './access-token/access-token.constants';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: ACCESS_TOKEN_STRATEGY_NAME }),
    JwtModule.registerAsync({
      inject: [authConfigFactory.KEY],
      useFactory: (authConfig: ConfigType<typeof authConfigFactory>) => ({
        secret: authConfig.accessToken.secret,
        signOptions: { expiresIn: authConfig.accessToken.expiresIn },
      }),
    }),
  ],
  controllers: [],
  providers: [],
})
export class AuthModule {}
