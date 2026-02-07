import { ApiProperty, ApiHideProperty } from '@nestjs/swagger';

export class CreateTipoClaseDto {
  @ApiHideProperty()
  uid?: string;

  @ApiProperty()
  nombre_tipo_clase: string;
}
