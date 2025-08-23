import { registerAs } from '@nestjs/config';
import z from 'zod';

export const typeOrmConfigFactory = registerAs('typeOrm', () => {
  const envSchema = z.object({
    POSTGRES_HOST: z.string(),
    POSTGRES_PORT: z.coerce.number().min(1).max(65535),
    POSTGRES_USERNAME: z.string(),
    POSTGRES_PASSWORD: z.string(),
    POSTGRES_DATABASE: z.string(),
  });

  const validatedEnv = envSchema.parse(process.env);

  return {
    connection: {
      type: 'postgres',
      host: validatedEnv.POSTGRES_HOST,
      port: validatedEnv.POSTGRES_PORT,
      username: validatedEnv.POSTGRES_USERNAME,
      password: validatedEnv.POSTGRES_PASSWORD,
      database: validatedEnv.POSTGRES_DATABASE,
    },
    options: {
      autoLoadEntities: true,
    },
  } as const;
});
