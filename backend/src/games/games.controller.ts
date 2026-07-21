import {
  Controller,
  Get,
  Post,
  Patch,
  Put,
  Delete,
  Param,
  Body,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { GamesService } from './games.service';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';
import { FindGamesQueryDto } from './dto/find-games-query.dto';

@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}


  @Get()
  findAll(@Query() query: FindGamesQueryDto) {
    return this.gamesService.findAll(query);
  }

  
  @Get(':id/price-history')
  getPriceHistory(@Param('id', ParseIntPipe) id: number) {
    return this.gamesService.getPriceHistory(id);
  }


  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.gamesService.findOne(id);
  }

  
  @Post()
  create(@Body() createGameDto: CreateGameDto) {
    return this.gamesService.create(createGameDto);
  }

  
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateGameDto: UpdateGameDto,
  ) {
    return this.gamesService.update(id, updateGameDto);
  }

  
  @Put(':id')
  replace(
    @Param('id', ParseIntPipe) id: number,
    @Body() createGameDto: CreateGameDto,
  ) {
    return this.gamesService.replace(id, createGameDto);
  }

  
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.gamesService.remove(id);
  }
}
