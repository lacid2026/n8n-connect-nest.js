import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { ForwardingService } from './forwarding.service';
import { SearchForwardingDto } from './dto/search-forwarding.dto';

@ApiTags('Forwarding - 포워딩/선적')
@Controller('api/forwarding')
export class ForwardingController {
    constructor(private readonly forwardingService: ForwardingService) { }

    @Get('shipments')
    @ApiOperation({
        summary: '선적 목록 조회',
        description:
            'B/L번호, 출발지/도착지 국가, 운송수단, 상태, 화주명으로 필터링하여 선적 목록을 조회합니다.',
    })
    findAll(@Query() searchDto: SearchForwardingDto) {
        return this.forwardingService.findAll(searchDto);
    }

    @Get('shipments/:id')
    @ApiOperation({
        summary: '선적 상세 조회',
        description: '선적 ID로 특정 선적의 상세 정보를 조회합니다.',
    })
    @ApiParam({
        name: 'id',
        description: '선적 ID (예: SHP-001)',
        example: 'SHP-001',
    })
    findOne(@Param('id') id: string) {
        return this.forwardingService.findOne(id);
    }
}
