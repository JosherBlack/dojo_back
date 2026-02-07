import { Module } from '@nestjs/common';
import { TipoClaseService } from './tipo_clase.service';
import { TipoClaseController } from './tipo_clase.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { TipoClase } from './entities/tipo_clase.entity';

@Module({
  imports: [SequelizeModule.forFeature([TipoClase])],
  controllers: [TipoClaseController],
  providers: [TipoClaseService],
})
export class TipoClaseModule {}
