import { Test, TestingModule } from '@nestjs/testing';
import { ApoderadosController } from './apoderados.controller';
import { ApoderadosService } from './apoderados.service';

describe('ApoderadosController', () => {
  let controller: ApoderadosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ApoderadosController],
      providers: [ApoderadosService],
    }).compile();

    controller = module.get<ApoderadosController>(ApoderadosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
