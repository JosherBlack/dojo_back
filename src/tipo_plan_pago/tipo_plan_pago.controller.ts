import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';

import { TipoPlanPagoService } from './tipo_plan_pago.service';
import { CreateTipoPlanPagoDto } from './dto/create-tipo_plan_pago.dto';
import { UpdateTipoPlanPagoDto } from './dto/update-tipo_plan_pago.dto';
import { ApiBasicAuth } from '@nestjs/swagger';

@ApiBasicAuth()
@Controller('tipo-plan-pago')
export class TipoPlanPagoController {
  constructor(private readonly tipoPlanPagoService: TipoPlanPagoService) {}

  @Get()
  findAll() {
    return this.tipoPlanPagoService.findAll();
  }

  @Post()
  create(@Body() createTipoPlanPagoDto: CreateTipoPlanPagoDto) {
    return this.tipoPlanPagoService.create(createTipoPlanPagoDto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTipoPlanPagoDto: UpdateTipoPlanPagoDto) {
    return this.tipoPlanPagoService.update(+id, updateTipoPlanPagoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tipoPlanPagoService.remove(+id);
  }
}

