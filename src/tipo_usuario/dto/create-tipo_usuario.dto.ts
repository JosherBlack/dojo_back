import { ApiProperty, ApiHideProperty } from '@nestjs/swagger';

export class CreateTipoUsuarioDto {
  @ApiHideProperty()
  uid?: string;

  @ApiProperty()
  tipo: string;
}


