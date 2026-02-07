import { Test, TestingModule } from '@nestjs/testing';
import { ApoderadosService } from './apoderados.service';

describe('ApoderadosService', () => {
  let service: ApoderadosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ApoderadosService],
    }).compile();

    service = module.get<ApoderadosService>(ApoderadosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
