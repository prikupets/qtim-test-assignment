import { Module } from '@nestjs/common';
import { ConfigModule, ConfigType } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { typeOrmConfigFactory } from './typeorm.config';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule.forFeature(typeOrmConfigFactory)],
      inject: [typeOrmConfigFactory.KEY],
      useFactory: (typeOrmConfig: ConfigType<typeof typeOrmConfigFactory>) => ({
        ...(typeOrmConfig.connection satisfies TypeOrmModuleOptions),
        ...(typeOrmConfig.options satisfies TypeOrmModuleOptions),
      }),
    }),
  ],
})
export class AppTypeOrmModule {}
