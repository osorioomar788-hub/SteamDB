import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Repository,
  Like,
  Between,
  MoreThanOrEqual,
  LessThanOrEqual,
  FindOptionsWhere,
  FindOptionsOrder,
} from 'typeorm';
import { Game } from './entities/game.entity';
import { PriceHistory } from './entities/price-history.entity';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';
import { FindGamesQueryDto } from './dto/find-games-query.dto';

export interface PaginatedGames {
  data: Game[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

@Injectable()
export class GamesService {
  constructor(
    @InjectRepository(Game)
    private readonly gamesRepository: Repository<Game>,
    @InjectRepository(PriceHistory)
    private readonly priceHistoryRepository: Repository<PriceHistory>,
  ) {}


  async findAll(queryDto: FindGamesQueryDto): Promise<PaginatedGames> {
    const {
      search,
      genre,
      minPrice,
      maxPrice,
      sortBy = 'id',
      order = 'ASC',
      page = 1,
      limit = 10,
    } = queryDto;

    const where: FindOptionsWhere<Game> = {};
    if (search) where.name = Like(`%${search}%`);
    if (genre) where.genre = Like(`%${genre}%`);

    if (minPrice !== undefined && maxPrice !== undefined) {
      where.price = Between(minPrice, maxPrice);
    } else if (minPrice !== undefined) {
      where.price = MoreThanOrEqual(minPrice);
    } else if (maxPrice !== undefined) {
      where.price = LessThanOrEqual(maxPrice);
    }

    const orderOption: FindOptionsOrder<Game> = { [sortBy]: order };

    const [data, total] = await this.gamesRepository.findAndCount({
      where,
      order: orderOption,
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    };
  }

  // GET /games/:id
  async findOne(id: number): Promise<Game> {
    const game = await this.gamesRepository.findOneBy({ id });
    if (!game) {
      throw new NotFoundException(`No se encontró el juego con id ${id}`);
    }
    return game;
  }


  async getPriceHistory(id: number): Promise<PriceHistory[]> {
    await this.findOne(id); // valida que el juego exista (si no, tira 404)
    return this.priceHistoryRepository.find({
      where: { gameId: id },
      order: { recordedAt: 'ASC' },
    });
  }

  async create(dto: CreateGameDto): Promise<Game> {
    const game = this.gamesRepository.create(dto);
    const saved = await this.gamesRepository.save(game);
    await this.recordPriceHistory(saved.id, saved.price);
    return saved;
  }


  async update(id: number, dto: UpdateGameDto): Promise<Game> {
    const game = await this.findOne(id);
    const priceChanged = dto.price !== undefined && Number(dto.price) !== Number(game.price);
    Object.assign(game, dto);
    const saved = await this.gamesRepository.save(game);
    if (priceChanged) {
      await this.recordPriceHistory(saved.id, saved.price);
    }
    return saved;
  }

  async replace(id: number, dto: CreateGameDto): Promise<Game> {
    const game = await this.findOne(id);
    const priceChanged = Number(dto.price) !== Number(game.price);
    Object.assign(game, dto);
    const saved = await this.gamesRepository.save(game);
    if (priceChanged) {
      await this.recordPriceHistory(saved.id, saved.price);
    }
    return saved;
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const game = await this.findOne(id);
    await this.gamesRepository.remove(game);
    return { deleted: true, id };
  }

  private async recordPriceHistory(gameId: number, price: number): Promise<void> {
    const entry = this.priceHistoryRepository.create({
      gameId,
      price,
      recordedAt: new Date().toISOString().slice(0, 10),
    });
    await this.priceHistoryRepository.save(entry);
  }
}
