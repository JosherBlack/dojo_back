import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TipoClaseService } from './tipo_clase.service';
import { CreateTipoClaseDto } from './dto/create-tipo_clase.dto';
import { UpdateTipoClaseDto } from './dto/update-tipo_clase.dto';
import { ApiBasicAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('tipo-clase')
@ApiBasicAuth()
@Controller('tipo-clase')
export class TipoClaseController {
  constructor(private readonly tipoClaseService: TipoClaseService) {}

  @Post()
  create(@Body() createTipoClaseDto: CreateTipoClaseDto) {
    return this.tipoClaseService.create(createTipoClaseDto);
  }

  @Get()
  findAll() {
    return this.tipoClaseService.findAll();
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTipoClaseDto: UpdateTipoClaseDto) {
    return this.tipoClaseService.update(+id, updateTipoClaseDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tipoClaseService.remove(+id);
  }
}
