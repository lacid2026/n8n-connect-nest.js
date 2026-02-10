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
exports.SearchCommonDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class SearchCommonDto {
    codeGroup;
    keyword;
    useYn;
}
exports.SearchCommonDto = SearchCommonDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: '코드 그룹명', example: 'COUNTRY' }),
    __metadata("design:type", String)
], SearchCommonDto.prototype, "codeGroup", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: '코드명 검색 키워드', example: 'KR' }),
    __metadata("design:type", String)
], SearchCommonDto.prototype, "keyword", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: '사용 여부',
        example: 'Y',
        enum: ['Y', 'N'],
    }),
    __metadata("design:type", String)
], SearchCommonDto.prototype, "useYn", void 0);
//# sourceMappingURL=search-common.dto.js.map