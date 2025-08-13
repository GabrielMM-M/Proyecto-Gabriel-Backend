import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger/dist';

export class CreateInterpreteDto {
  @ApiProperty()
  @IsNotEmpty({ message: 'EL campo nombre no debe ser vacio' })
  @IsString({ message: 'El campo nombre debe ser una cadena' })
  @MaxLength(100, {
    message: 'El campo nombre debe ser menor a 100 caracteres',
  })
  nombre: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo nacionalidad no debe ser vacio' })
  @IsString({ message: 'El campo nacionalidad debe ser una cadena' })
  @MaxLength(100, {
    message: 'El campo nacionalidad debe ser menor a 50 caracteres',
  })
  nacionalidad: string;
}
