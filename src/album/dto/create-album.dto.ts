import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateAlbumDto {
  @ApiProperty()
  @IsNotEmpty({ message: 'EL campo nombre no debe ser vacio' })
  idInterprete: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'EL campo nombre no debe ser vacio' })
  @IsString({ message: 'El campo nombre debe ser una cadena' })
  @MaxLength(120, {
    message: 'El campo nombre debe ser menor a 100 caracteres',
  })
  nombre: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'EL campo nombre no debe ser vacio' })
  @IsString({ message: 'El campo nombre debe ser una cadena' })
  fechaLanzamiento: Date;
}
