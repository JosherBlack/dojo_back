import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAlumnoDto } from './dto/create-alumno.dto';
import { UpdateAlumnoDto } from './dto/update-alumno.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Alumno } from './entities/alumno.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class AlumnosService {
  constructor(
    @InjectModel(Alumno)
    private alumnoModel: typeof Alumno,
  ) {}

  create(createAlumnoDto: CreateAlumnoDto) {
    return this.alumnoModel.create({
      ...createAlumnoDto,
      alumno_uid: randomUUID(),
    } as any);
  }

  findAll() {
    return this.alumnoModel.findAll();
  }

  async findOne(id: number) {
    const alumno = await this.alumnoModel.findByPk(id);
    if (!alumno) {
      throw new NotFoundException(`El alumno con ID ${id} no existe`);
    }
    return alumno;
  }

  async update(id: number, updateAlumnoDto: UpdateAlumnoDto) {
    const alumno = await this.findOne(id);
    return alumno.update(updateAlumnoDto);
  }

  async remove(id: number) {
    const alumno = await this.findOne(id);
    return alumno.destroy();
  }
}
