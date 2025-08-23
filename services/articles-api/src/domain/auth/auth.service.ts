import { Injectable } from '@nestjs/common';
import { SignInService } from './sign-in/sign-in.service';
import { SignInRequest } from './sign-in/sign-in.dto';

@Injectable()
export class AuthService {
  constructor(private readonly signInService: SignInService) {}

  async signIn(dto: SignInRequest) {
    return this.signInService.signIn(dto);
  }
}
