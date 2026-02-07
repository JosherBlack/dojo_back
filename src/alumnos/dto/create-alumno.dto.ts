import { ApiProperty, ApiHideProperty } from '@nestjs/swagger';

export class CreateAlumnoDto {
  @ApiProperty()
  alumno_nombres: string;

  @ApiProperty()
  alumno_apellidop: string;

  @ApiProperty()
  alumno_apellidom: string;

  @ApiProperty()
  alumno_curso: number;

  @ApiHideProperty()
  alumno_uid?: string;

  @ApiProperty()
  alumno_tipo: string;

  @ApiProperty()
  alumno_cinturon: string;

  @ApiProperty()
  alumno_telefono: string;

  @ApiProperty()
  alumno_ecorreo: string;

  @ApiProperty()
  alumno_fecha_ingreso: string;

  @ApiProperty()
  alumno_fecha_pago: string;

  @ApiProperty()
  alumno_vigente: number;

  @ApiProperty()
  alumno_codigo_apoderado: string;

  @ApiProperty()
  nombre_completo: string;

  @ApiProperty()
  is_apo: number;


  @ApiProperty()
  fecha_cumpleanos: string;
}



