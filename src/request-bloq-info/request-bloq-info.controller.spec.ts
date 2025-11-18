import { Test, TestingModule } from '@nestjs/testing';
import { RequestBloqInfoController } from './request-bloq-info.controller';

describe('RequestBloqInfoController', () => {
  let controller: RequestBloqInfoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RequestBloqInfoController],
    }).compile();

    controller = module.get<RequestBloqInfoController>(RequestBloqInfoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
