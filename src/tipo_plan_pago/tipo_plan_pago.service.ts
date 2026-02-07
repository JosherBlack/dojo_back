import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { TipoPlanPago } from './entities/tipo_plan_pago.entity';
import { CreateTipoPlanPagoDto } from './dto/create-tipo_plan_pago.dto';
import { UpdateTipoPlanPagoDto } from './dto/update-tipo_plan_pago.dto';
import { randomUUID } from 'crypto';

@Injectable()
export class TipoPlanPagoService {
  constructor(
    @InjectModel(TipoPlanPago)
    private tipoPlanPagoRepository: typeof TipoPlanPago,
  ) {}

  findAll() {
    return this.tipoPlanPagoRepository.findAll();
  }

  create(createTipoPlanPagoDto: CreateTipoPlanPagoDto) {
    return this.tipoPlanPagoRepository.create({
      ...createTipoPlanPagoDto,
      uid: randomUUID(),
    });
  }


  async findOne(id: number) {
    const tipoPlanPago = await this.tipoPlanPagoRepository.findByPk(id);
    if (!tipoPlanPago) {
      throw new NotFoundException(`El tipo de plan de pago con ID ${id} no existe`);
    }
    return tipoPlanPago;
  }

  async update(id: number, updateTipoPlanPagoDto: UpdateTipoPlanPagoDto) {
    const tipoPlanPago = await this.findOne(id);
    return tipoPlanPago.update(updateTipoPlanPagoDto);
  }

  async remove(id: number) {
    const tipoPlanPago = await this.findOne(id);
    return tipoPlanPago.destroy();
  }
}

