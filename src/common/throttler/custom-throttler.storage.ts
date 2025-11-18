import { Injectable, Logger } from '@nestjs/common';
import { ThrottlerStorage } from '@nestjs/throttler';
import { ThrottlerStorageRecord } from '@nestjs/throttler/dist/throttler-storage-record.interface';

@Injectable()
export class CustomThrottlerStorage implements ThrottlerStorage {
  private storage = new Map<string, number[]>();
  private readonly logger = new Logger(CustomThrottlerStorage.name);

  async increment(
    key: string,
    ttl: number,
    limit: number,
    blockDuration: number,
    throttlerName: string,
  ): Promise<ThrottlerStorageRecord> {
    const now = Date.now();
    const ttlMilliseconds = ttl;
    const blockDurationMilliseconds = blockDuration;

    let record = this.storage.get(key) || [];
    record = record.filter((timestamp) => timestamp + ttlMilliseconds > now);
    record.push(now);
    this.storage.set(key, record);

    const totalHits = record.length;
    const oldestTimestamp = record[0];
    const timeToExpire = Math.max(
      0,
      Math.ceil((oldestTimestamp + ttlMilliseconds - now) / 1000),
    );

    const isBlocked = totalHits > limit;
    const timeToBlockExpire = isBlocked
      ? Math.ceil(blockDurationMilliseconds / 1000)
      : 0;

    if (isBlocked) {
      this.logger.warn(
        `🚫 Rate limit EXCEEDED - Key: ${key} | Hits: ${totalHits}/${limit} | Throttler: ${throttlerName}`,
      );
    } else {
      this.logger.log(
        `✅ Request allowed - Key: ${key} | Hits: ${totalHits}/${limit} | Throttler: ${throttlerName}`,
      );
    }

    return {
      totalHits,
      timeToExpire,
      isBlocked,
      timeToBlockExpire,
    };
  }
}
