import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { PriceHistory } from './price-history.entity';

@Entity('games')
export class Game {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 150 })
  name: string;

  @Column({ type: 'varchar', length: 100 })
  genre: string;

  @Column({ type: 'decimal', precision: 8, scale: 2 })
  price: number;

  @Column({ name: 'lowest_price', type: 'decimal', precision: 8, scale: 2 })
  lowestPrice: number;

  @Column({ type: 'decimal', precision: 3, scale: 1 })
  rating: number;

  // URL de la portada/imagen del juego (opcional)
  @Column({ name: 'image_url', type: 'varchar', length: 500, nullable: true })
  imageUrl: string | null;

  @OneToMany(() => PriceHistory, (history) => history.game)
  priceHistory: PriceHistory[];
}
