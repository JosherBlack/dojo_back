import { PartialType } from '@nestjs/swagger';
import { CreateTipoAlumnoDto } from './create-tipo_alumno.dto';

export class UpdateTipoAlumnoDto extends PartialType(CreateTipoAlumnoDto) {}
