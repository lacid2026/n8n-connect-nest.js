"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForwardingModule = void 0;
const common_1 = require("@nestjs/common");
const forwarding_controller_1 = require("./forwarding.controller");
const forwarding_service_1 = require("./forwarding.service");
let ForwardingModule = class ForwardingModule {
};
exports.ForwardingModule = ForwardingModule;
exports.ForwardingModule = ForwardingModule = __decorate([
    (0, common_1.Module)({
        controllers: [forwarding_controller_1.ForwardingController],
        providers: [forwarding_service_1.ForwardingService],
        exports: [forwarding_service_1.ForwardingService],
    })
], ForwardingModule);
//# sourceMappingURL=forwarding.module.js.map