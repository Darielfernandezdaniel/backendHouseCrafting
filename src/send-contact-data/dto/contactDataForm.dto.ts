import { IsString, IsOptional, IsArray, ArrayNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ContactDataFormDto {
  @ApiProperty({
    description: 'Nombre de la persona que envía el formulario',
    example: 'Juan Pérez',
  })
  @IsString()
  name: string;

  @ApiPropertyOptional({
    description: 'Correo electrónico de contacto',
    example: 'juan@example.com',
  })
  @IsOptional()
  @IsString()
  email?: string;

  @ApiPropertyOptional({
    description: 'Número de teléfono de contacto',
    example: '+34123456789',
  })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({
    description: 'Lista de servicios solicitados max-5',
    example: ['reparación', 'mantenimiento'],
    type: [String],
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  services: string[];
}
