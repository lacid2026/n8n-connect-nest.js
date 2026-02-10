"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForwardingService = void 0;
const common_1 = require("@nestjs/common");
let ForwardingService = class ForwardingService {
    mockShipments = [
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
    findAll(searchDto) {
        let results = [...this.mockShipments];
        if (searchDto.blNo) {
            results = results.filter((s) => s.blNo.toUpperCase().includes(searchDto.blNo.toUpperCase()));
        }
        if (searchDto.originCountry) {
            results = results.filter((s) => s.originCountry.toUpperCase() ===
                searchDto.originCountry.toUpperCase());
        }
        if (searchDto.destinationCountry) {
            results = results.filter((s) => s.destinationCountry.toUpperCase() ===
                searchDto.destinationCountry.toUpperCase());
        }
        if (searchDto.transportMode) {
            results = results.filter((s) => s.transportMode.toUpperCase() ===
                searchDto.transportMode.toUpperCase());
        }
        if (searchDto.status) {
            results = results.filter((s) => s.status.toUpperCase() === searchDto.status.toUpperCase());
        }
        if (searchDto.shipperKeyword) {
            const kw = searchDto.shipperKeyword.toLowerCase();
            results = results.filter((s) => s.shipper.toLowerCase().includes(kw) ||
                s.consignee.toLowerCase().includes(kw));
        }
        return {
            totalCount: results.length,
            items: results,
        };
    }
    findOne(id) {
        const shipment = this.mockShipments.find((s) => s.id.toUpperCase() === id.toUpperCase());
        if (!shipment) {
            throw new common_1.NotFoundException(`선적 정보를 찾을 수 없습니다. (ID: ${id})`);
        }
        return shipment;
    }
};
exports.ForwardingService = ForwardingService;
exports.ForwardingService = ForwardingService = __decorate([
    (0, common_1.Injectable)()
], ForwardingService);
//# sourceMappingURL=forwarding.service.js.map