import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTipoClaseDto } from './dto/create-tipo_clase.dto';
import { UpdateTipoClaseDto } from './dto/update-tipo_clase.dto';
import { InjectModel } from '@nestjs/sequelize';
import { TipoClase } from './entities/tipo_clase.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class TipoClaseService {
  constructor(
    @InjectModel(TipoClase)
    private tipoClaseRepository: typeof TipoClase,
  ) {}

  create(createTipoClaseDto: CreateTipoClaseDto) {
    return this.tipoClaseRepository.create({
      ...createTipoClaseDto,
      uid: randomUUID(),
    });
  }

  findAll() {
    return this.tipoClaseRepository.findAll();
  }

  async findOne(id: number) {
    const tipoClase = await this.tipoClaseRepository.findByPk(id);
    if (!tipoClase) {
      throw new NotFoundException(`El tipo de clase con ID ${id} no existe`);
    }
    return tipoClase;
  }

  async update(id: number, updateTipoClaseDto: UpdateTipoClaseDto) {
    const tipoClase = await this.findOne(id);
    return tipoClase.update(updateTipoClaseDto);
  }

  async remove(id: number) {
    const tipoClase = await this.findOne(id);
    return tipoClase.destroy();
  }
}
