import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { TipoPlanPago } from './entities/tipo_plan_pago.entity';
import { TipoPlanPagoService } from './tipo_plan_pago.service';
import { TipoPlanPagoController } from './tipo_plan_pago.controller';

@Module({
  imports: [SequelizeModule.forFeature([TipoPlanPago])],
  controllers: [TipoPlanPagoController],
  providers: [TipoPlanPagoService],
  exports: [SequelizeModule],
})
export class TipoPlanPagoModule {}
