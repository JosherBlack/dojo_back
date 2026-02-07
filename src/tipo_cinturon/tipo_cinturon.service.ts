import { Injectable, NotFoundException } from '@nestjs/common';
import { TipoCinturon } from './entities/tipo_cinturon.entity';
import { InjectModel } from '@nestjs/sequelize';
import { CreateTipoCinturonDto } from './dto/create-tipo_cinturon.dto';
import { UpdateTipoCinturonDto } from './dto/update-tipo_cinturon.dto';
import { randomUUID } from 'crypto';

@Injectable()
export class TipoCinturonService {
  constructor(
    @InjectModel(TipoCinturon)
    private tipoCinturonRepository: typeof TipoCinturon,
  ) {}

  findAll() {
    return this.tipoCinturonRepository.findAll();
  }

  create(createTipoCinturonDto: CreateTipoCinturonDto) {
    return this.tipoCinturonRepository.create({
      ...createTipoCinturonDto,
      tipo_cinturon_uid: randomUUID(),
    });
  }


  async findOne(id: number) {
    const tipoCinturon = await this.tipoCinturonRepository.findByPk(id);
    if (!tipoCinturon) {
      throw new NotFoundException(`El tipo de cinturón con ID ${id} no existe`);
    }
    return tipoCinturon;
  }

  async update(id: number, updateTipoCinturonDto: UpdateTipoCinturonDto) {
    const tipoCinturon = await this.findOne(id);
    return tipoCinturon.update(updateTipoCinturonDto);
  }

  async remove(id: number) {
    const tipoCinturon = await this.findOne(id);
    return tipoCinturon.destroy();
  }
}

