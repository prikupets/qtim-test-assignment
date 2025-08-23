import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInRequest, SignInResponse } from './sign-in/sign-in.dto';
import { ApiCreatedResponse } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiCreatedResponse({ type: SignInResponse })
  @Post('sign-in')
  async signIn(@Body() dto: SignInRequest): Promise<SignInResponse> {
    return this.authService.signIn(dto);
  }

  @ApiCreatedResponse({ type: RegisterResponse })
  @Post('register')
  async register(@Body() dto: RegisterRequest): Promise<RegisterResponse> {
    return this.authService.register(dto);
  }
}
