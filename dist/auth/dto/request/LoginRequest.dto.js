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
exports.LoginRequestDTO = void 0;
const class_validator_1 = require("class-validator");
const ValidationMessages_enum_1 = require("../../../_common/enums/ValidationMessages.enum");
class LoginRequestDTO {
}
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.EMAIL_OR_PHONE, ValidationMessages_enum_1.ValidationType.NOT_EMPTY) }),
    (0, class_validator_1.MinLength)(6, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.EMAIL_OR_PHONE, ValidationMessages_enum_1.ValidationType.MIN_LENGTH, 6) }),
    (0, class_validator_1.MaxLength)(50, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.EMAIL_OR_PHONE, ValidationMessages_enum_1.ValidationType.MAX_LENGTH, 50) }),
    __metadata("design:type", String)
], LoginRequestDTO.prototype, "emailOrPhone", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.EMAIL_OR_PHONE, ValidationMessages_enum_1.ValidationType.NOT_EMPTY) }),
    (0, class_validator_1.MinLength)(6, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.EMAIL_OR_PHONE, ValidationMessages_enum_1.ValidationType.MIN_LENGTH, 6) }),
    (0, class_validator_1.MaxLength)(50, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.EMAIL_OR_PHONE, ValidationMessages_enum_1.ValidationType.MAX_LENGTH, 50) }),
    (0, class_validator_1.IsStrongPassword)({}, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.PASSWORD, ValidationMessages_enum_1.ValidationType.NOT_STRONG) }),
    __metadata("design:type", String)
], LoginRequestDTO.prototype, "password", void 0);
exports.LoginRequestDTO = LoginRequestDTO;
//# sourceMappingURL=LoginRequest.dto.js.map