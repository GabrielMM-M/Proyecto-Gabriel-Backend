import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUrl,
  MaxLength,
} from 'class-validator';
import { Timestamp } from 'typeorm';

export class CreateCancionDto {
  @ApiProperty()
  @IsNumber({}, { message: 'Debe ser un numero' })
  idGenero: number;

  @ApiProperty()
  @IsNumber({}, { message: 'Debe ser un numero' })
  idAlbum: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'EL campo nombre no debe ser vacio' })
  @IsString({ message: 'El campo nombre debe ser una cadena' })
  @MaxLength(100, {
    message: 'El campo nombre debe ser menor a 100 caracteres',
  })
  nombre: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'EL campo duracion no debe ser vacio' })
  @MaxLength(80, {
    message: 'El campo nombre debe ser menor a 100 caracteres',
  })
  duracion: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'EL campo nombre no debe ser vacio' })
  @IsString({ message: 'El campo nombre debe ser una cadena' })
  @MaxLength(80, {
    message: 'El campo nombre debe ser menor a 100 caracteres',
  })
  tags: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'EL campo nombre no debe ser vacio' })
  @MaxLength(500, {
    message: 'El campo nombre debe ser menor a 100 caracteres',
  })
  @IsUrl()
  url: string;
}
