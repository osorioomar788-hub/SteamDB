import { PartialType } from '@nestjs/mapped-types';
import { CreateGameDto } from './create-game.dto';

// PartialType hace que todos los campos de CreateGameDto sean opcionales,
// ideal para un PATCH (actualización parcial).
export class UpdateGameDto extends PartialType(CreateGameDto) {}
