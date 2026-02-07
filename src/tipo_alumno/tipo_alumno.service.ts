import { Injectable, NotFoundException } from '@nestjs/common';
import { TipoAlumno } from './entities/tipo_alumno.entity';
import { InjectModel } from '@nestjs/sequelize';
import { CreateTipoAlumnoDto } from './dto/create-tipo_alumno.dto';
import { UpdateTipoAlumnoDto } from './dto/update-tipo_alumno.dto';
import { randomUUID } from 'crypto';

@Injectable()
export class TipoAlumnoService {
  constructor(
    @InjectModel(TipoAlumno)
    private tipoAlumnoRepository: typeof TipoAlumno,
  ) {}

  findAll() {
    return this.tipoAlumnoRepository.findAll();
  }

  create(createTipoAlumnoDto: CreateTipoAlumnoDto) {
    return this.tipoAlumnoRepository.create({
      ...createTipoAlumnoDto,
      uid: randomUUID(),
    });
  }


  async findOne(id: number) {
    const tipoAlumno = await this.tipoAlumnoRepository.findByPk(id);
    if (!tipoAlumno) {
      throw new NotFoundException(`El tipo de alumno con ID ${id} no existe`);
    }
    return tipoAlumno;
  }

  async update(id: number, updateTipoAlumnoDto: UpdateTipoAlumnoDto) {
    const tipoAlumno = await this.findOne(id);
    return tipoAlumno.update(updateTipoAlumnoDto);
  }

  async remove(id: number) {
    const tipoAlumno = await this.findOne(id);
    return tipoAlumno.destroy();
  }
}

