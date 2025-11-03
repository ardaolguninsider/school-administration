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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const LoginRequest_dto_1 = require("./dto/request/LoginRequest.dto");
const base_response_1 = require("../_base/response/base.response");
const ResponseMessages_enum_1 = require("../_common/enums/ResponseMessages.enum");
const auth_service_1 = require("./auth.service");
const RegisterRequest_dto_1 = require("./dto/request/RegisterRequest.dto");
const UserTypes_enum_1 = require("../_common/enums/UserTypes.enum");
const Parent_mapper_1 = require("../_common/mapper/Parent.mapper");
const typeorm_1 = require("../_common/typeorm");
const Manager_mapper_1 = require("../_common/mapper/Manager.mapper");
const roles_guard_1 = require("../_common/guard/roles.guard");
let AuthController = class AuthController {
    constructor(authService) {
        this.authService = authService;
    }
    async login(body, res) {
        try {
            const result = await this.authService.login(body);
            const userData = result.user instanceof typeorm_1.Parent ? Parent_mapper_1.ParentMapper.toUserDto(result.user) : Manager_mapper_1.ManagerMapper.toUserDto(result.user);
            res.json(new base_response_1.BaseResponse({ user: userData, accessToken: result.accessToken, refreshToken: result.refreshToken }, ResponseMessages_enum_1.ResponseMessages.SUCCESS, true));
        }
        catch (ex) {
            throw ex;
        }
    }
    async register(body, res) {
        try {
            if (body.userType === UserTypes_enum_1.UserTypes.STUDENT)
                throw new common_1.BadGatewayException(ResponseMessages_enum_1.ResponseMessages.USR_TYPE_NOT_VALID_FOR_REGISTER);
            const result = await this.authService.register(body);
            const userData = result.user instanceof typeorm_1.Parent ? Parent_mapper_1.ParentMapper.toUserDto(result.user) : Manager_mapper_1.ManagerMapper.toUserDto(result.user);
            res.json(new base_response_1.BaseResponse({ user: userData, accessToken: result.accessToken, refreshToken: result.refreshToken }, ResponseMessages_enum_1.ResponseMessages.SUCCESS, true));
        }
        catch (ex) {
            throw ex;
        }
    }
    getToken(req) {
        return req.headers['authorization'];
    }
    logout() { }
    refreshToken() { }
    guard(req) {
        console.log(req.user);
        return "Success";
    }
};
__decorate([
    (0, common_1.Post)('login'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LoginRequest_dto_1.LoginRequestDTO, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Post)('register'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RegisterRequest_dto_1.RegisterRequestDTO, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "register", null);
__decorate([
    (0, common_1.Get)('token'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "getToken", null);
__decorate([
    (0, common_1.Post)('logout'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "logout", null);
__decorate([
    (0, common_1.Post)('refresh-token'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "refreshToken", null);
__decorate([
    (0, common_1.Get)('guard'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, common_1.SetMetadata)('roles', [UserTypes_enum_1.UserTypes.PARENT, UserTypes_enum_1.UserTypes.MANAGER]),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "guard", null);
AuthController = __decorate([
    (0, common_1.Controller)('auth'),
    __param(0, (0, common_1.Inject)(auth_service_1.AuthService)),
    __metadata("design:paramtypes", [auth_service_1.AuthService])
], AuthController);
exports.AuthController = AuthController;
//# sourceMappingURL=auth.controller.js.map