import { Body, Controller, Post } from '@nestjs/common';
import { RequestBlogInfoDTO } from './DTO/request-bloq-info.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RequestBloqInfoService } from './request-blo-info.services';
import { Throttle } from '@nestjs/throttler';

@Controller('request-bloq-info')
@Throttle({ default: { limit: 50, ttl: 60000 } })
export class RequestBloqInfoController {
  constructor(
    private readonly requestBloqInfoService: RequestBloqInfoService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Recibir dato del Servicio',
    description:
      'Depending of the services it will check the directory inside bloqDirectory',
  })
  @ApiResponse({ status: 201, description: 'And Array of Articules' })
  @ApiResponse({ status: 400, description: 'Error en los datos enviados.' })
  @Post()
  async receiveServicesName(@Body() dto: RequestBlogInfoDTO) {
    return this.requestBloqInfoService.getArticles(
      dto.miString,
      dto.offset || 0,
    );
  }
}
