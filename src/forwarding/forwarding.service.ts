import { Injectable, NotFoundException } from '@nestjs/common';
import { SearchForwardingDto } from './dto/search-forwarding.dto';

@Injectable()
export class ForwardingService {
    // Mock 데이터 - 추후 실제 DB 쿼리로 교체
    private readonly mockShipments = [
        {
            id: 'SHP-001',
            blNo: 'SDSF2026020001',
            shipper: '삼성전자',
            consignee: 'Samsung America Inc.',
            originPort: 'KRPUS',
            originCountry: 'KR',
            destinationPort: 'USLAX',
            destinationCountry: 'US',
            transportMode: 'SEA',
            status: 'IN_TRANSIT',
            incoterms: 'FOB',
            etd: '2026-02-05',
            eta: '2026-02-25',
            commodity: '반도체 장비',
            weight: 15000,
            weightUnit: 'KG',
            containerCount: 3,
            containerType: '40HC',
            createdAt: '2026-01-28T09:00:00Z',
        },
        {
            id: 'SHP-002',
            blNo: 'SDSF2026020002',
            shipper: 'LG화학',
            consignee: 'LG Chem Europe GmbH',
            originPort: 'KRPUS',
            originCountry: 'KR',
            destinationPort: 'DEHAM',
            destinationCountry: 'DE',
            transportMode: 'SEA',
            status: 'BOOKED',
            incoterms: 'CIF',
            etd: '2026-02-15',
            eta: '2026-03-10',
            commodity: '배터리 원자재',
            weight: 22000,
            weightUnit: 'KG',
            containerCount: 5,
            containerType: '20GP',
            createdAt: '2026-02-01T14:30:00Z',
        },
        {
            id: 'SHP-003',
            blNo: 'SDSA2026010001',
            shipper: '삼성SDI',
            consignee: 'Samsung SDI America',
            originPort: 'KRICN',
            originCountry: 'KR',
            destinationPort: 'USORD',
            destinationCountry: 'US',
            transportMode: 'AIR',
            status: 'DELIVERED',
            incoterms: 'FOB',
            etd: '2026-01-20',
            eta: '2026-01-22',
            commodity: '배터리 샘플',
            weight: 500,
            weightUnit: 'KG',
            containerCount: 0,
            containerType: null,
            createdAt: '2026-01-15T10:00:00Z',
        },
        {
            id: 'SHP-004',
            blNo: 'SDSF2026020003',
            shipper: '현대자동차',
            consignee: 'Hyundai Motor America',
            originPort: 'KRPUS',
            originCountry: 'KR',
            destinationPort: 'USLGB',
            destinationCountry: 'US',
            transportMode: 'SEA',
            status: 'IN_TRANSIT',
            incoterms: 'FOB',
            etd: '2026-02-08',
            eta: '2026-02-28',
            commodity: '자동차 부품',
            weight: 45000,
            weightUnit: 'KG',
            containerCount: 10,
            containerType: '40HC',
            createdAt: '2026-02-03T08:00:00Z',
        },
        {
            id: 'SHP-005',
            blNo: 'SDSF2026020004',
            shipper: 'SK하이닉스',
            consignee: 'SK Hynix Semiconductor (China)',
            originPort: 'KRICN',
            originCountry: 'KR',
            destinationPort: 'CNTAO',
            destinationCountry: 'CN',
            transportMode: 'SEA',
            status: 'BOOKED',
            incoterms: 'CIF',
            etd: '2026-02-18',
            eta: '2026-02-22',
            commodity: '메모리 반도체',
            weight: 8000,
            weightUnit: 'KG',
            containerCount: 2,
            containerType: '20GP',
            createdAt: '2026-02-05T11:00:00Z',
        },
    ];

    /**
     * 선적 목록 조회 (필터 지원)
     */
    findAll(searchDto: SearchForwardingDto) {
        let results = [...this.mockShipments];

        if (searchDto.blNo) {
            results = results.filter((s) =>
                s.blNo.toUpperCase().includes(searchDto.blNo!.toUpperCase()),
            );
        }

        if (searchDto.originCountry) {
            results = results.filter(
                (s) =>
                    s.originCountry.toUpperCase() ===
                    searchDto.originCountry!.toUpperCase(),
            );
        }

        if (searchDto.destinationCountry) {
            results = results.filter(
                (s) =>
                    s.destinationCountry.toUpperCase() ===
                    searchDto.destinationCountry!.toUpperCase(),
            );
        }

        if (searchDto.transportMode) {
            results = results.filter(
                (s) =>
                    s.transportMode.toUpperCase() ===
                    searchDto.transportMode!.toUpperCase(),
            );
        }

        if (searchDto.status) {
            results = results.filter(
                (s) => s.status.toUpperCase() === searchDto.status!.toUpperCase(),
            );
        }

        if (searchDto.shipperKeyword) {
            const kw = searchDto.shipperKeyword.toLowerCase();
            results = results.filter(
                (s) =>
                    s.shipper.toLowerCase().includes(kw) ||
                    s.consignee.toLowerCase().includes(kw),
            );
        }

        return {
            totalCount: results.length,
            items: results,
        };
    }

    /**
     * 특정 선적 상세 조회
     */
    findOne(id: string) {
        const shipment = this.mockShipments.find(
            (s) => s.id.toUpperCase() === id.toUpperCase(),
        );

        if (!shipment) {
            throw new NotFoundException(
                `선적 정보를 찾을 수 없습니다. (ID: ${id})`,
            );
        }

        return shipment;
    }
}
