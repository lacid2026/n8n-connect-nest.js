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
exports.ForwardingController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const forwarding_service_1 = require("./forwarding.service");
const search_forwarding_dto_1 = require("./dto/search-forwarding.dto");
let ForwardingController = class ForwardingController {
    forwardingService;
    constructor(forwardingService) {
        this.forwardingService = forwardingService;
    }
    findAll(searchDto) {
        return this.forwardingService.findAll(searchDto);
    }
    findOne(id) {
        return this.forwardingService.findOne(id);
    }
};
exports.ForwardingController = ForwardingController;
__decorate([
    (0, common_1.Get)('shipments'),
    (0, swagger_1.ApiOperation)({
        summary: '선적 목록 조회',
        description: 'B/L번호, 출발지/도착지 국가, 운송수단, 상태, 화주명으로 필터링하여 선적 목록을 조회합니다.',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [search_forwarding_dto_1.SearchForwardingDto]),
    __metadata("design:returntype", void 0)
], ForwardingController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('shipments/:id'),
    (0, swagger_1.ApiOperation)({
        summary: '선적 상세 조회',
        description: '선적 ID로 특정 선적의 상세 정보를 조회합니다.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: '선적 ID (예: SHP-001)',
        example: 'SHP-001',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ForwardingController.prototype, "findOne", null);
exports.ForwardingController = ForwardingController = __decorate([
    (0, swagger_1.ApiTags)('Forwarding - 포워딩/선적'),
    (0, common_1.Controller)('api/forwarding'),
    __metadata("design:paramtypes", [forwarding_service_1.ForwardingService])
], ForwardingController);
//# sourceMappingURL=forwarding.controller.js.map