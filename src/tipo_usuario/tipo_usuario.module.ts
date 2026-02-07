import { Module } from '@nestjs/common';
import { TipoUsuarioService } from './tipo_usuario.service';
import { TipoUsuarioController } from './tipo_usuario.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { TipoUsuario } from './entities/tipo_usuario.entity';

@Module({
  imports: [SequelizeModule.forFeature([TipoUsuario])],
  controllers: [TipoUsuarioController],
  providers: [TipoUsuarioService],
})
export class TipoUsuarioModule {}
