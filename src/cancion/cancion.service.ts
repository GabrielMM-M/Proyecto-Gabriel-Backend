import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCancionDto } from './dto/create-cancion.dto';
import { UpdateCancionDto } from './dto/update-cancion.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CancionEntity } from './entities/cancion.entity';
import { UpdateInterpreteDto } from 'src/interprete/dto/update-interprete.dto';

@Injectable()
export class CancionService {
  constructor(
    @InjectRepository(CancionEntity)
    private repository: Repository<CancionEntity>,
  ) {}

  async create(createCancionDto: CreateCancionDto): Promise<CancionEntity> {
    const newInterprete = await this.repository.save({
      idGenero: createCancionDto.idGenero,
      idAlbum: createCancionDto.idAlbum,
      nombre: createCancionDto.nombre,
      duracion: createCancionDto.duracion,
      tags: createCancionDto.tags,
      url: createCancionDto.url,
    });
    return newInterprete;
  }

  async findAll(): Promise<CancionEntity[]> {
    return await this.repository.find();
  }

  async findOne(id: number): Promise<CancionEntity> {
    const existe = await this.repository.findOne({ where: { id } });
    if (!existe) throw new NotFoundException(`El interprete ${id} no esxite.`);
    return existe;
  }

  async update(
    id: number,
    updateCancionDto: UpdateCancionDto,
  ): Promise<CancionEntity> {
    const existe = await this.repository.findOne({ where: { id } });
    if (!existe) throw new NotFoundException(`El interprete ${id} no esxite.`);

    const updateInterprete = Object.assign(existe, updateCancionDto);
    return this.repository.save(updateInterprete);
  }

  async remove(id: number): Promise<void> {
    const existe = await this.repository.findOne({ where: { id } });
    if (!existe) throw new NotFoundException(`El interprete ${id} no esxite.`);

    await this.repository.delete(id);
  }
}
