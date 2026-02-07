import { Module } from '@nestjs/common';
import { TipoCinturonService } from './tipo_cinturon.service';
import { TipoCinturonController } from './tipo_cinturon.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { TipoCinturon } from './entities/tipo_cinturon.entity';

@Module({
  imports: [SequelizeModule.forFeature([TipoCinturon])],
  controllers: [TipoCinturonController],
  providers: [TipoCinturonService],
})
export class TipoCinturonModule {}
