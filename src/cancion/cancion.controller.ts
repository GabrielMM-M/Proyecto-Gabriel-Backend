import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { CancionService } from './cancion.service';
import { CreateCancionDto } from './dto/create-cancion.dto';
import { UpdateCancionDto } from './dto/update-cancion.dto';
import { CancionEntity } from './entities/cancion.entity';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@ApiTags('canciones')
@ApiBearerAuth()
@Controller('canciones')
export class CancionController {
  constructor(private readonly cancionService: CancionService) {}

  @Post()
  create(@Body() createCancionDto: CreateCancionDto): Promise<CancionEntity> {
    return this.cancionService.create(createCancionDto);
  }

  @Get()
  findAll(): Promise<CancionEntity[]> {
    return this.cancionService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<CancionEntity> {
    return this.cancionService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateCancionDto: UpdateCancionDto,
  ): Promise<CancionEntity> {
    return this.cancionService.update(+id, updateCancionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.cancionService.remove(+id);
  }
}
