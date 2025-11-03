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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const parent_service_1 = require("../parent/parent.service");
const bcrypt = require("bcrypt");
const ResponseMessages_enum_1 = require("../_common/enums/ResponseMessages.enum");
const UserTypes_enum_1 = require("../_common/enums/UserTypes.enum");
const jwt_1 = require("@nestjs/jwt");
const manager_service_1 = require("../manager/manager.service");
let AuthService = class AuthService {
    async register(body) {
        const isAvailable = await this.isAvailableForRegister(body);
        if (isAvailable) {
            if (body.userType === UserTypes_enum_1.UserTypes.PARENT) {
                const hashedPassword = await bcrypt.hash(body.password, 10);
                const parent = await this.parentService.createParent(Object.assign(Object.assign({}, body), { password: hashedPassword }));
                const payload = { 'email': parent === null || parent === void 0 ? void 0 : parent.email, 'phone': parent === null || parent === void 0 ? void 0 : parent.phone, 'name': parent === null || parent === void 0 ? void 0 : parent.name, 'lastname': parent === null || parent === void 0 ? void 0 : parent.lastname, 'id': parent.id, type: UserTypes_enum_1.UserTypes.PARENT };
                const accessToken = this.jwtService.sign(payload);
                const refreshToken = this.jwtService.sign(payload, { expiresIn: '30d' });
                return { 'user': parent, 'refreshToken': refreshToken, 'accessToken': accessToken };
            }
            else {
                const hashedPassword = await bcrypt.hash(body.password, 10);
                const manager = await this.managerService.createManager(Object.assign(Object.assign({}, body), { password: hashedPassword }));
                const payload = { 'email': manager === null || manager === void 0 ? void 0 : manager.email, 'phone': manager === null || manager === void 0 ? void 0 : manager.phone, 'name': manager === null || manager === void 0 ? void 0 : manager.name, 'lastname': manager === null || manager === void 0 ? void 0 : manager.lastname, 'id': manager.id, type: UserTypes_enum_1.UserTypes.MANAGER };
                const accessToken = this.jwtService.sign(payload);
                const refreshToken = this.jwtService.sign(payload, { expiresIn: '30d' });
                return { 'user': manager, 'refreshToken': refreshToken, 'accessToken': accessToken };
            }
        }
    }
    constructor(parentService, jwtService, managerService) {
        this.parentService = parentService;
        this.jwtService = jwtService;
        this.managerService = managerService;
    }
    async login(data) {
        const parent = await this.parentService.findParentForLogin(data.emailOrPhone, this.isEmail(data.emailOrPhone));
        const manager = await this.managerService.findManagerForLogin(data.emailOrPhone, this.isEmail(data.emailOrPhone));
        if (parent && bcrypt.compareSync(data.password, parent.password)) {
            const payload = { 'email': parent === null || parent === void 0 ? void 0 : parent.email, 'phone': parent === null || parent === void 0 ? void 0 : parent.phone, 'name': parent === null || parent === void 0 ? void 0 : parent.name, 'lastname': parent === null || parent === void 0 ? void 0 : parent.lastname, 'id': parent.id, 'type': UserTypes_enum_1.UserTypes.PARENT };
            const accessToken = this.jwtService.sign(payload);
            const refreshToken = this.jwtService.sign(payload, { expiresIn: '30d' });
            return { 'user': parent, 'refreshToken': refreshToken, 'accessToken': accessToken };
        }
        else if (manager && bcrypt.compareSync(data.password, manager.password)) {
            const payload = { 'email': manager === null || manager === void 0 ? void 0 : manager.email, 'phone': manager === null || manager === void 0 ? void 0 : manager.phone, 'name': manager === null || manager === void 0 ? void 0 : manager.name, 'lastname': manager === null || manager === void 0 ? void 0 : manager.lastname, 'id': manager.id, 'type': UserTypes_enum_1.UserTypes.MANAGER };
            const accessToken = this.jwtService.sign(payload);
            const refreshToken = this.jwtService.sign(payload, { expiresIn: '30d' });
            return { 'user': manager, 'refreshToken': refreshToken, 'accessToken': accessToken };
        }
        else {
            throw new common_1.NotFoundException(ResponseMessages_enum_1.ResponseMessages.PASSWORD_OR_EMAIL_WRONG);
        }
    }
    isEmail(emailOrPhone) {
        return emailOrPhone.includes('@');
    }
    async isAvailableForRegister(body) {
        if (body.userType === UserTypes_enum_1.UserTypes.PARENT) {
            const isEmailAvailableForParent = await this.parentService.isEmailAvailable(body.email);
            const isPhoneAvailableForParent = await this.parentService.isPhoneAvailable(body.phone);
            if (isEmailAvailableForParent) {
                throw new common_1.BadGatewayException(ResponseMessages_enum_1.ResponseMessages.EMAIL_ALREADY_EXISTS);
            }
            else if (isPhoneAvailableForParent) {
                throw new common_1.BadGatewayException(ResponseMessages_enum_1.ResponseMessages.PHONE_ALREADY_EXISTS);
            }
            return true;
        }
        else {
            const isEmailAvailableForParent = await this.managerService.isEmailAvailable(body.email);
            const isPhoneAvailableForParent = await this.managerService.isPhoneAvailable(body.phone);
            if (isEmailAvailableForParent) {
                throw new common_1.BadGatewayException(ResponseMessages_enum_1.ResponseMessages.EMAIL_ALREADY_EXISTS);
            }
            else if (isPhoneAvailableForParent) {
                throw new common_1.BadGatewayException(ResponseMessages_enum_1.ResponseMessages.PHONE_ALREADY_EXISTS);
            }
            return true;
        }
    }
};
AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)((0, common_1.forwardRef)(() => parent_service_1.ParentService))),
    __param(2, (0, common_1.Inject)((0, common_1.forwardRef)(() => manager_service_1.ManagerService))),
    __metadata("design:paramtypes", [parent_service_1.ParentService, jwt_1.JwtService, manager_service_1.ManagerService])
], AuthService);
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map