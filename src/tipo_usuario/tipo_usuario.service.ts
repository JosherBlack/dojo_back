import { Injectable, NotFoundException } from '@nestjs/common';
import { TipoUsuario } from './entities/tipo_usuario.entity';
import { InjectModel } from '@nestjs/sequelize';
import { CreateTipoUsuarioDto } from './dto/create-tipo_usuario.dto';
import { UpdateTipoUsuarioDto } from './dto/update-tipo_usuario.dto';
import { randomUUID } from 'crypto';

@Injectable()
export class TipoUsuarioService {
  constructor(
    @InjectModel(TipoUsuario)
    private tipoUsuarioRepository: typeof TipoUsuario,
  ) {}

  findAll() {
    return this.tipoUsuarioRepository.findAll();
  }

  create(createTipoUsuarioDto: CreateTipoUsuarioDto) {
    return this.tipoUsuarioRepository.create({
      ...createTipoUsuarioDto,
      uid: randomUUID(),
    });
  }


  async findOne(id: number) {
    const tipoUsuario = await this.tipoUsuarioRepository.findByPk(id);
    if (!tipoUsuario) {
      throw new NotFoundException(`El tipo de usuario con ID ${id} no existe`);
    }
    return tipoUsuario;
  }

  async update(id: number, updateTipoUsuarioDto: UpdateTipoUsuarioDto) {
    const tipoUsuario = await this.findOne(id);
    return tipoUsuario.update(updateTipoUsuarioDto);
  }

  async remove(id: number) {
    const tipoUsuario = await this.findOne(id);
    return tipoUsuario.destroy();
  }
}

