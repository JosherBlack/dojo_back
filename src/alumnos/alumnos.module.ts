import { Module } from '@nestjs/common';
import { AlumnosService } from './alumnos.service';
import { AlumnosController } from './alumnos.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Alumno } from './entities/alumno.entity';

@Module({
  imports: [SequelizeModule.forFeature([Alumno])],
  controllers: [AlumnosController],
  providers: [AlumnosService],
})
export class AlumnosModule {}
