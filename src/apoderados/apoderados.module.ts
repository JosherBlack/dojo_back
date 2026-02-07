import { Module } from '@nestjs/common';
import { ApoderadosService } from './apoderados.service';
import { ApoderadosController } from './apoderados.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Apoderado } from './entities/apoderado.entity';

@Module({
  imports: [SequelizeModule.forFeature([Apoderado])],
  controllers: [ApoderadosController],
  providers: [ApoderadosService],
})
export class ApoderadosModule {}
