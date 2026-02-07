import { PartialType } from '@nestjs/swagger';
import { CreateTipoPlanPagoDto } from './create-tipo_plan_pago.dto';

export class UpdateTipoPlanPagoDto extends PartialType(CreateTipoPlanPagoDto) {}
