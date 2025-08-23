import { registerAs } from '@nestjs/config';
import z from 'zod';

export const authConfigFactory = registerAs('auth', () => {
  const envSchema = z.object({
    AUTH_ACCESS_TOKEN_SECRET: z.string().min(32).max(1024),
    AUTH_ACCESS_TOKEN_EXPIRES_IN: z.string(),
    AUTH_ACCESS_TOKEN_VERSION: z.string(),
  });

  const validatedEnv = envSchema.parse(process.env);

  return {
    accessToken: {
      secret: validatedEnv.AUTH_ACCESS_TOKEN_SECRET,
      expiresIn: validatedEnv.AUTH_ACCESS_TOKEN_EXPIRES_IN,
      version: validatedEnv.AUTH_ACCESS_TOKEN_VERSION,
    },
  };
});
