import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TipoAlumnoService } from './tipo_alumno.service';
import { ApiBasicAuth } from '@nestjs/swagger';
import { CreateTipoAlumnoDto } from './dto/create-tipo_alumno.dto';
import { UpdateTipoAlumnoDto } from './dto/update-tipo_alumno.dto';

@ApiBasicAuth()
@Controller('tipo-alumno')
export class TipoAlumnoController {
  constructor(private readonly tipoAlumnoService: TipoAlumnoService) {}

  @Get()
  findAll() {
    return this.tipoAlumnoService.findAll();
  }

  @Post()
  create(@Body() createTipoAlumnoDto: CreateTipoAlumnoDto) {
    return this.tipoAlumnoService.create(createTipoAlumnoDto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTipoAlumnoDto: UpdateTipoAlumnoDto) {
    return this.tipoAlumnoService.update(+id, updateTipoAlumnoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tipoAlumnoService.remove(+id);
  }
}

