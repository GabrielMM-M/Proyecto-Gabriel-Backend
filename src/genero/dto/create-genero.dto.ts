import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateGeneroDto {
  @ApiProperty()
  @IsNotEmpty({ message: 'EL campo nombre no debe ser vacio' })
  @IsString({ message: 'El campo nombre debe ser una cadena' })
  @MaxLength(100, {
    message: 'El campo nombre debe ser menor a 100 caracteres',
  })
  descripcion: string;
}
