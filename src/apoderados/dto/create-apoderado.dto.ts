import { ApiProperty, ApiHideProperty } from '@nestjs/swagger';

export class CreateApoderadoDto {
  @ApiHideProperty()
  apoderado_uid?: string;

  @ApiProperty()
  apoderado_nombres: string;

  @ApiProperty()
  apoderado_apellidop: string;

  @ApiProperty()
  apoderado_apellidom: string;

  @ApiProperty()
  apoderado_ecorreo: string;

  @ApiProperty()
  apoderado_telefono: string;

  @ApiProperty()
  apoderado_alumno_relacionado: string;

  @ApiProperty()
  apoderado_fecha_pago: string;

  @ApiProperty()
  nombre_completo: string;
}



