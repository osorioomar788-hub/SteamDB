import { IsString, IsNotEmpty, IsNumber, Min, Max, IsOptional, IsUrl } from 'class-validator';

export class CreateGameDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  genre: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsNumber()
  @Min(0)
  lowestPrice: number;

  @IsNumber()
  @Min(0)
  @Max(10)
  rating: number;

  @IsOptional()
  @IsUrl({ require_tld: false })
  imageUrl?: string;
}
