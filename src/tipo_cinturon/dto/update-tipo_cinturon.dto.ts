import { PartialType } from '@nestjs/swagger';
import { CreateTipoCinturonDto } from './create-tipo_cinturon.dto';

export class UpdateTipoCinturonDto extends PartialType(CreateTipoCinturonDto) {}
