import { ApiProperty, ApiHideProperty } from '@nestjs/swagger';

export class CreateTipoCinturonDto {
  @ApiHideProperty()
  tipo_cinturon_uid?: string;



  @ApiProperty()
  tipo_cinturon_color: string;

  @ApiProperty()
  tipo_cinturon_tip: number;
}


