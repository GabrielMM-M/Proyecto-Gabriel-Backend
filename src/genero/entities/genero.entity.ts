import { CancionEntity } from 'src/cancion/entities/cancion.entity';
import {
  Column,
  Entity,
  OneToMany,
  PrimaryColumn,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('generos')
export class GeneroEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  descripcion: string;

  @OneToMany(() => CancionEntity, (cancion) => cancion.genero)
  canciones: CancionEntity[];
}
