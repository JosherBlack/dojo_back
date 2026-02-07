import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateApoderadoDto } from './dto/create-apoderado.dto';
import { UpdateApoderadoDto } from './dto/update-apoderado.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Apoderado } from './entities/apoderado.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class ApoderadosService {
  constructor(
    @InjectModel(Apoderado)
    private apoderadoModel: typeof Apoderado,
  ) {}

  create(createApoderadoDto: CreateApoderadoDto) {
    return this.apoderadoModel.create({
      ...createApoderadoDto,
      apoderado_uid: randomUUID(),
    } as any);
  }



  findAll() {
    return this.apoderadoModel.findAll();
  }

  async findOne(id: number) {
    const apoderado = await this.apoderadoModel.findByPk(id);
    if (!apoderado) {
      throw new NotFoundException(`El apoderado con ID ${id} no existe`);
    }
    return apoderado;
  }

  async update(id: number, updateApoderadoDto: UpdateApoderadoDto) {
    const apoderado = await this.findOne(id);
    return apoderado.update(updateApoderadoDto);
  }

  async remove(id: number) {
    const apoderado = await this.findOne(id);
    return apoderado.destroy();
  }
}
