import { Module } from '@nestjs/common';
import { TipoAlumnoService } from './tipo_alumno.service';
import { TipoAlumnoController } from './tipo_alumno.controller';

import { TipoAlumno } from './entities/tipo_alumno.entity';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports: [SequelizeModule.forFeature([TipoAlumno])],
  controllers: [TipoAlumnoController],
  providers: [TipoAlumnoService],
})
export class TipoAlumnoModule {}
