import { ApiProperty, ApiHideProperty } from '@nestjs/swagger';

export class CreateUsuarioDto {
  @ApiHideProperty()
  uid?: string;

  @ApiProperty()
  usuario: string;

  @ApiProperty()
  password: string;

  @ApiProperty()
  tipo: string;

  @ApiProperty()
  version: number;
}


