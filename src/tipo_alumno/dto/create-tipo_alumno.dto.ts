import { ApiProperty, ApiHideProperty } from '@nestjs/swagger';

export class CreateTipoAlumnoDto {
  @ApiHideProperty()
  uid?: string;

  @ApiProperty()
  tipo_alumno: string;
}


