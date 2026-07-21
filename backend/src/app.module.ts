import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GamesModule } from './games/games.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // lee el archivo .env
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: parseInt(config.get<string>('DB_PORT', '3306'), 10),
        username: config.get<string>('DB_USERNAME', 'root'),
        password: config.get<string>('DB_PASSWORD', ''),
        database: config.get<string>('DB_DATABASE', 'steamdb'),
        // autoLoadEntities registra automáticamente cualquier entidad que
        // se declare en un módulo con TypeOrmModule.forFeature([...]),
        // así no hay que tocar este archivo cada vez que agreguemos una tabla.
        autoLoadEntities: true,
        // synchronize crea/actualiza las tablas automáticamente según la entidad.
        // Muy cómodo en desarrollo.
        synchronize: true,
      }),
    }),
    GamesModule,
  ],
})
export class AppModule {}
