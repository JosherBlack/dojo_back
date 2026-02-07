import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';

import { TipoCinturonService } from './tipo_cinturon.service';
import { ApiBasicAuth } from '@nestjs/swagger';
import { CreateTipoCinturonDto } from './dto/create-tipo_cinturon.dto';
import { UpdateTipoCinturonDto } from './dto/update-tipo_cinturon.dto';

@ApiBasicAuth()
@Controller('tipo-cinturon')
export class TipoCinturonController {
  constructor(private readonly tipoCinturonService: TipoCinturonService) {}

  @Get()
  findAll() {
    return this.tipoCinturonService.findAll();
  }

  @Post()
  create(@Body() createTipoCinturonDto: CreateTipoCinturonDto) {
    return this.tipoCinturonService.create(createTipoCinturonDto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTipoCinturonDto: UpdateTipoCinturonDto) {
    return this.tipoCinturonService.update(+id, updateTipoCinturonDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tipoCinturonService.remove(+id);
  }
}

