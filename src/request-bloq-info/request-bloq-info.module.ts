import { Module } from '@nestjs/common';
import { RequestBloqInfoController } from './request-bloq-info.controller';
import { RequestBloqInfoService } from './request-blo-info.services';

@Module({
  controllers: [RequestBloqInfoController],
  providers: [RequestBloqInfoService],
  exports: [RequestBloqInfoService],
})
export class RequestBloqInfoModule {}
