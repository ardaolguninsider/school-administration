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
exports.ParentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("../_common/typeorm");
const typeorm_3 = require("typeorm");
let ParentService = class ParentService {
    async createParent(data) {
        const parent = this.parentRepo.create(data);
        return (await this.parentRepo.save(parent));
    }
    async isPhoneAvailable(phone) {
        return await this.parentRepo.exists({ where: { phone: phone }, withDeleted: true });
    }
    async isEmailAvailable(email) {
        return await this.parentRepo.exists({ where: { email: email }, withDeleted: true });
    }
    constructor(parentRepo) {
        this.parentRepo = parentRepo;
    }
    async findParentForLogin(emailOrPhone, isEmail) {
        let parent;
        if (isEmail) {
            parent = await this.parentRepo.findOneBy({ email: emailOrPhone });
        }
        else {
            parent = await this.parentRepo.findOneBy({ phone: emailOrPhone });
        }
        return parent;
    }
};
ParentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(typeorm_2.Parent)),
    __metadata("design:paramtypes", [typeorm_3.Repository])
], ParentService);
exports.ParentService = ParentService;
//# sourceMappingURL=parent.service.js.map