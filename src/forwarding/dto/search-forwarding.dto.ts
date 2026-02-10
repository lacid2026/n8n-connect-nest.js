import { ApiPropertyOptional } from '@nestjs/swagger';

export class SearchForwardingDto {
    @ApiPropertyOptional({
        description: 'B/L 번호',
        example: 'SDSF2026020001',
    })
    blNo?: string;

    @ApiPropertyOptional({
        description: '출발지 국가코드',
        example: 'KR',
    })
    originCountry?: string;

    @ApiPropertyOptional({
        description: '도착지 국가코드',
        example: 'US',
    })
    destinationCountry?: string;

    @ApiPropertyOptional({
        description: '운송 수단',
        example: 'SEA',
        enum: ['SEA', 'AIR', 'TRUCK'],
    })
    transportMode?: string;

    @ApiPropertyOptional({
        description: '선적 상태',
        example: 'IN_TRANSIT',
        enum: ['BOOKED', 'IN_TRANSIT', 'DELIVERED'],
    })
    status?: string;

    @ApiPropertyOptional({
        description: '화주명 검색 키워드',
        example: '삼성',
    })
    shipperKeyword?: string;
}
