import { ApiProperty, ApiHideProperty } from '@nestjs/swagger';

export class CreateTipoPlanPagoDto {
  @ApiHideProperty()
  uid?: string;


  @ApiProperty()
  nombre_plan: string;

  @ApiProperty()
  codigo_plan: string;
}
