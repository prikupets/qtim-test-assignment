import { registerAs } from '@nestjs/config';
import { z } from 'zod';

export const appConfigFactory = registerAs('app', () => {
  const envSchema = z.object({
    GENERAL_API_PORT: z.coerce.number().int(),
    DOMAIN: z.string().url(),
    ENV: z.enum(['dev', 'staging', 'production']),
    npm_package_version: z.string().describe('Автоматически устанавливается NPM / PNPM / Yarn и прочими'),
  });

  const validatedEnv = envSchema.parse(process.env);

  return {
    port: validatedEnv.GENERAL_API_PORT,
    domain: validatedEnv.DOMAIN,
    environment: validatedEnv.ENV,
    version: validatedEnv.npm_package_version,
  };
});
