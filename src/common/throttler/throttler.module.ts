import { Module } from '@nestjs/common';
import { CustomThrottlerStorage } from './custom-throttler.storage';

@Module({
  providers: [CustomThrottlerStorage],
  exports: [CustomThrottlerStorage],
})
export class ThrottlerConfigModule {}
