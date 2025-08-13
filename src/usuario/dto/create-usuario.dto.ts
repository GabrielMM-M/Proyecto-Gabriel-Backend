import { IsNotEmpty, IsNumber, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger/dist';

export class CreateUsuarioDto {
  @ApiProperty()
  @IsNotEmpty({ message: 'EL campo usuario no debe ser vacio' })
  @IsString({ message: 'El campo usuario debe ser una cadena' })
  @MaxLength(10, {
    message: 'El campo nombre debe ser menor a 100 caracteres',
  })
  usuario: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo email no debe ser vacio' })
  @IsString({ message: 'El campo email no tiene el formato correcto' })
  @MaxLength(60, {
    message: 'El campo email debe ser menor a 50 caracteres',
  })
  email: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo rol no debe ser vacio' })
  @IsString({ message: 'El campo rol debe ser una cadena' })
  @MaxLength(20, {
    message: 'El campo rol debe ser menor a 50 caracteres',
  })
  rol: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo premium no debe ser vacio' })
  @IsNumber({}, { message: 'El campo premium debe ser una cadena' })
  premium: number;
}
