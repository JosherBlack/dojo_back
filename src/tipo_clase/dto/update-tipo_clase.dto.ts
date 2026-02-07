import { PartialType } from '@nestjs/swagger';
import { CreateTipoClaseDto } from './create-tipo_clase.dto';

export class UpdateTipoClaseDto extends PartialType(CreateTipoClaseDto) {}
