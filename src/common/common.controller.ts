import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { CommonService } from './common.service';
import { SearchCommonDto } from './dto/search-common.dto';

@ApiTags('Common - 공통코드')
@Controller('api/common')
export class CommonController {
    constructor(private readonly commonService: CommonService) { }

    @Get('codes')
    @ApiOperation({
        summary: '공통 코드 목록 조회',
        description:
            '코드 그룹, 키워드, 사용여부로 필터링하여 공통 코드를 조회합니다.',
    })
    findAll(@Query() searchDto: SearchCommonDto) {
        return this.commonService.findAll(searchDto);
    }

    @Get('codes/:codeGroup')
    @ApiOperation({
        summary: '특정 코드 그룹 조회',
        description: '지정한 코드 그룹에 속하는 코드 목록을 조회합니다.',
    })
    @ApiParam({
        name: 'codeGroup',
        description: '코드 그룹명 (예: COUNTRY, TRANSPORT_MODE, INCOTERMS, STATUS)',
        example: 'COUNTRY',
    })
    findByCodeGroup(@Param('codeGroup') codeGroup: string) {
        return this.commonService.findByCodeGroup(codeGroup);
    }
}
