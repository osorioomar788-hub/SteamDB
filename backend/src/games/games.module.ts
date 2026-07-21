import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Game } from './entities/game.entity';
import { PriceHistory } from './entities/price-history.entity';
import { GamesService } from './games.service';
import { GamesController } from './games.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Game, PriceHistory])],
  controllers: [GamesController],
  providers: [GamesService],
})
export class GamesModule {}
