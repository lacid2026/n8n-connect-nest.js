"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommonService = void 0;
const common_1 = require("@nestjs/common");
let CommonService = class CommonService {
    mockCodes = [
        {
            codeGroup: 'COUNTRY',
            code: 'KR',
            codeName: '대한민국',
            description: 'Republic of Korea',
            useYn: 'Y',
            sortOrder: 1,
        },
        {
            codeGroup: 'COUNTRY',
            code: 'US',
            codeName: '미국',
            description: 'United States of America',
            useYn: 'Y',
            sortOrder: 2,
        },
        {
            codeGroup: 'COUNTRY',
            code: 'CN',
            codeName: '중국',
            description: "People's Republic of China",
            useYn: 'Y',
            sortOrder: 3,
        },
        {
            codeGroup: 'COUNTRY',
            code: 'JP',
            codeName: '일본',
            description: 'Japan',
            useYn: 'Y',
            sortOrder: 4,
        },
        {
            codeGroup: 'TRANSPORT_MODE',
            code: 'SEA',
            codeName: '해상운송',
            description: 'Sea Freight',
            useYn: 'Y',
            sortOrder: 1,
        },
        {
            codeGroup: 'TRANSPORT_MODE',
            code: 'AIR',
            codeName: '항공운송',
            description: 'Air Freight',
            useYn: 'Y',
            sortOrder: 2,
        },
        {
            codeGroup: 'TRANSPORT_MODE',
            code: 'TRUCK',
            codeName: '육상운송',
            description: 'Trucking',
            useYn: 'Y',
            sortOrder: 3,
        },
        {
            codeGroup: 'INCOTERMS',
            code: 'FOB',
            codeName: 'Free On Board',
            description: '본선인도조건',
            useYn: 'Y',
            sortOrder: 1,
        },
        {
            codeGroup: 'INCOTERMS',
            code: 'CIF',
            codeName: 'Cost, Insurance and Freight',
            description: '운임보험료포함조건',
            useYn: 'Y',
            sortOrder: 2,
        },
        {
            codeGroup: 'INCOTERMS',
            code: 'EXW',
            codeName: 'Ex Works',
            description: '공장인도조건',
            useYn: 'N',
            sortOrder: 3,
        },
        {
            codeGroup: 'STATUS',
            code: 'BOOKED',
            codeName: '부킹완료',
            description: 'Booking Confirmed',
            useYn: 'Y',
            sortOrder: 1,
        },
        {
            codeGroup: 'STATUS',
            code: 'IN_TRANSIT',
            codeName: '운송중',
            description: 'In Transit',
            useYn: 'Y',
            sortOrder: 2,
        },
        {
            codeGroup: 'STATUS',
            code: 'DELIVERED',
            codeName: '배송완료',
            description: 'Delivered',
            useYn: 'Y',
            sortOrder: 3,
        },
    ];
    findAll(searchDto) {
        let results = [...this.mockCodes];
        if (searchDto.codeGroup) {
            results = results.filter((c) => c.codeGroup.toUpperCase() === searchDto.codeGroup.toUpperCase());
        }
        if (searchDto.keyword) {
            const kw = searchDto.keyword.toLowerCase();
            results = results.filter((c) => c.code.toLowerCase().includes(kw) ||
                c.codeName.toLowerCase().includes(kw) ||
                c.description.toLowerCase().includes(kw));
        }
        if (searchDto.useYn) {
            results = results.filter((c) => c.useYn === searchDto.useYn.toUpperCase());
        }
        return {
            totalCount: results.length,
            items: results,
        };
    }
    findByCodeGroup(codeGroup) {
        const results = this.mockCodes.filter((c) => c.codeGroup.toUpperCase() === codeGroup.toUpperCase());
        return {
            codeGroup: codeGroup.toUpperCase(),
            totalCount: results.length,
            items: results,
        };
    }
};
exports.CommonService = CommonService;
exports.CommonService = CommonService = __decorate([
    (0, common_1.Injectable)()
], CommonService);
//# sourceMappingURL=common.service.js.map