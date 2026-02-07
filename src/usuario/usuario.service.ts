import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Usuario } from './entities/usuario.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectModel(Usuario)
    private usuarioModel: typeof Usuario,
  ) {}

  create(createUsuarioDto: CreateUsuarioDto) {
    return this.usuarioModel.create({
      ...createUsuarioDto,
      uid: randomUUID(),
    } as any);
  }


  findAll() {
    return this.usuarioModel.findAll();
  }

  findOne(id: number) {
    return this.usuarioModel.findByPk(id);
  }

  async findByUsuario(usuario: string) {
    const user = await this.usuarioModel.findOne({ where: { usuario } });
    if (!user) {
      throw new NotFoundException(`El usuario ${usuario} no existe`);
    }
    return user;
  }



  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    return this.usuarioModel.update(updateUsuarioDto, { where: { id } });
  }

  remove(id: number) {
    return this.usuarioModel.destroy({ where: { id } });
  }
}

