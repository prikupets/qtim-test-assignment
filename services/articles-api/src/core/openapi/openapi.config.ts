import { registerAs } from '@nestjs/config';
import z from 'zod';

export const openApiConfigFactory = registerAs('openapi', () => {
  const envSchema = z.object({
    OPENAPI_AUTH_USERNAME: z.string(),
    OPENAPI_AUTH_PASSWORD: z.string(),
  });

  const validatedEnv = envSchema.parse(process.env);

  return {
    title: 'Articles API',
    description: 'OpenAPI Docs',
    auth: {
      username: validatedEnv.OPENAPI_AUTH_USERNAME,
      password: validatedEnv.OPENAPI_AUTH_PASSWORD,
    },
  } as const;
});
