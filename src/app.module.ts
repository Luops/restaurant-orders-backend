import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'fabrios12361236',
      database: 'restaurant_orders',
      autoLoadEntities: true,
      synchronize: true, // Só para desenvolvimento! Em produção use migrations
    }),
    UserModule,
    UsersModule
  ],
})
export class AppModule {}
