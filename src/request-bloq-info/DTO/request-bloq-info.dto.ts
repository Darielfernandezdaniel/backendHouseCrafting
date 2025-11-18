import { IsString, IsOptional, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class RequestBlogInfoDTO {
  @ApiProperty({
    description: 'Nombre del tema',
    example: 'Pintura',
  })
  @IsString()
  miString: string;

  @ApiProperty({
    description: 'Índice desde donde empezar (0, 12, 24...)',
    example: 0,
    required: false,
    default: 0,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  offset?: number;
}
