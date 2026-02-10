"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchForwardingDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class SearchForwardingDto {
    blNo;
    originCountry;
    destinationCountry;
    transportMode;
    status;
    shipperKeyword;
}
exports.SearchForwardingDto = SearchForwardingDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'B/L 번호',
        example: 'SDSF2026020001',
    }),
    __metadata("design:type", String)
], SearchForwardingDto.prototype, "blNo", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: '출발지 국가코드',
        example: 'KR',
    }),
    __metadata("design:type", String)
], SearchForwardingDto.prototype, "originCountry", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: '도착지 국가코드',
        example: 'US',
    }),
    __metadata("design:type", String)
], SearchForwardingDto.prototype, "destinationCountry", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: '운송 수단',
        example: 'SEA',
        enum: ['SEA', 'AIR', 'TRUCK'],
    }),
    __metadata("design:type", String)
], SearchForwardingDto.prototype, "transportMode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: '선적 상태',
        example: 'IN_TRANSIT',
        enum: ['BOOKED', 'IN_TRANSIT', 'DELIVERED'],
    }),
    __metadata("design:type", String)
], SearchForwardingDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: '화주명 검색 키워드',
        example: '삼성',
    }),
    __metadata("design:type", String)
], SearchForwardingDto.prototype, "shipperKeyword", void 0);
//# sourceMappingURL=search-forwarding.dto.js.map