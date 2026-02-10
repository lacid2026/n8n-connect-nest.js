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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommonController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const common_service_1 = require("./common.service");
const search_common_dto_1 = require("./dto/search-common.dto");
let CommonController = class CommonController {
    commonService;
    constructor(commonService) {
        this.commonService = commonService;
    }
    findAll(searchDto) {
        return this.commonService.findAll(searchDto);
    }
    findByCodeGroup(codeGroup) {
        return this.commonService.findByCodeGroup(codeGroup);
    }
};
exports.CommonController = CommonController;
__decorate([
    (0, common_1.Get)('codes'),
    (0, swagger_1.ApiOperation)({
        summary: '공통 코드 목록 조회',
        description: '코드 그룹, 키워드, 사용여부로 필터링하여 공통 코드를 조회합니다.',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [search_common_dto_1.SearchCommonDto]),
    __metadata("design:returntype", void 0)
], CommonController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('codes/:codeGroup'),
    (0, swagger_1.ApiOperation)({
        summary: '특정 코드 그룹 조회',
        description: '지정한 코드 그룹에 속하는 코드 목록을 조회합니다.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'codeGroup',
        description: '코드 그룹명 (예: COUNTRY, TRANSPORT_MODE, INCOTERMS, STATUS)',
        example: 'COUNTRY',
    }),
    __param(0, (0, common_1.Param)('codeGroup')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CommonController.prototype, "findByCodeGroup", null);
exports.CommonController = CommonController = __decorate([
    (0, swagger_1.ApiTags)('Common - 공통코드'),
    (0, common_1.Controller)('api/common'),
    __metadata("design:paramtypes", [common_service_1.CommonService])
], CommonController);
//# sourceMappingURL=common.controller.js.map