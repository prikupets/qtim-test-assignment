import { Module } from '@nestjs/common';
import { AppTypeOrmModule } from './core/typeorm/typeorm.module';

@Module({
  imports: [AppTypeOrmModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
