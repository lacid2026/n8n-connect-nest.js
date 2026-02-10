import { ApiPropertyOptional } from '@nestjs/swagger';

export class SearchCommonDto {
    @ApiPropertyOptional({ description: '코드 그룹명', example: 'COUNTRY' })
    codeGroup?: string;

    @ApiPropertyOptional({ description: '코드명 검색 키워드', example: 'KR' })
    keyword?: string;

    @ApiPropertyOptional({
        description: '사용 여부',
        example: 'Y',
        enum: ['Y', 'N'],
    })
    useYn?: string;
}
