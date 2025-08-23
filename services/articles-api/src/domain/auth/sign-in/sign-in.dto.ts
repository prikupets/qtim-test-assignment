import { createZodDto } from '@anatine/zod-nestjs';
import z from 'zod';

export class SignInRequest extends createZodDto(
  z.strictObject({
    email: z.string().email(),
    password: z.string(),
  }),
) {}

export class SignInResponse extends createZodDto(
  z.strictObject({
    accessToken: z.string(),
  }),
) {}
