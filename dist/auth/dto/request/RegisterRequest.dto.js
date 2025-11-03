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
exports.RegisterRequestDTO = void 0;
const class_validator_1 = require("class-validator");
const UserTypes_enum_1 = require("../../../_common/enums/UserTypes.enum");
const ValidationMessages_enum_1 = require("../../../_common/enums/ValidationMessages.enum");
class RegisterRequestDTO {
}
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.EMAIL, ValidationMessages_enum_1.ValidationType.NOT_EMPTY) }),
    (0, class_validator_1.MinLength)(6, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.EMAIL, ValidationMessages_enum_1.ValidationType.MIN_LENGTH, 6) }),
    (0, class_validator_1.MaxLength)(50, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.EMAIL, ValidationMessages_enum_1.ValidationType.MAX_LENGTH, 50) }),
    __metadata("design:type", String)
], RegisterRequestDTO.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.PHONE, ValidationMessages_enum_1.ValidationType.NOT_EMPTY) }),
    (0, class_validator_1.MinLength)(6, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.PHONE, ValidationMessages_enum_1.ValidationType.MIN_LENGTH, 6) }),
    (0, class_validator_1.MaxLength)(50, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.PHONE, ValidationMessages_enum_1.ValidationType.MAX_LENGTH, 50) }),
    __metadata("design:type", String)
], RegisterRequestDTO.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.NAME, ValidationMessages_enum_1.ValidationType.NOT_EMPTY) }),
    (0, class_validator_1.MinLength)(2, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.NAME, ValidationMessages_enum_1.ValidationType.MIN_LENGTH, 2) }),
    (0, class_validator_1.MaxLength)(50, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.NAME, ValidationMessages_enum_1.ValidationType.MAX_LENGTH, 50) }),
    __metadata("design:type", String)
], RegisterRequestDTO.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.LASTNAME, ValidationMessages_enum_1.ValidationType.NOT_EMPTY) }),
    (0, class_validator_1.MinLength)(2, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.LASTNAME, ValidationMessages_enum_1.ValidationType.MIN_LENGTH, 2) }),
    (0, class_validator_1.MaxLength)(50, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.LASTNAME, ValidationMessages_enum_1.ValidationType.MAX_LENGTH, 50) }),
    __metadata("design:type", String)
], RegisterRequestDTO.prototype, "lastname", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.EMAIL_OR_PHONE, ValidationMessages_enum_1.ValidationType.NOT_EMPTY) }),
    (0, class_validator_1.MinLength)(6, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.EMAIL_OR_PHONE, ValidationMessages_enum_1.ValidationType.MIN_LENGTH, 6) }),
    (0, class_validator_1.MaxLength)(50, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.EMAIL_OR_PHONE, ValidationMessages_enum_1.ValidationType.MAX_LENGTH, 50) }),
    (0, class_validator_1.IsStrongPassword)({}, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.PASSWORD, ValidationMessages_enum_1.ValidationType.NOT_STRONG) }),
    __metadata("design:type", String)
], RegisterRequestDTO.prototype, "password", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(UserTypes_enum_1.UserTypes, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.USR_TYPE, ValidationMessages_enum_1.ValidationType.NOT_VALID) }),
    (0, class_validator_1.IsNotEmpty)({ message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.USR_TYPE, ValidationMessages_enum_1.ValidationType.NOT_EMPTY) }),
    __metadata("design:type", String)
], RegisterRequestDTO.prototype, "userType", void 0);
exports.RegisterRequestDTO = RegisterRequestDTO;
//# sourceMappingURL=RegisterRequest.dto.js.map