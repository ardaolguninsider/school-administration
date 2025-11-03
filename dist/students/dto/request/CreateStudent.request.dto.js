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
exports.CreateStudentRequestDTO = void 0;
const class_validator_1 = require("class-validator");
const ValidationMessages_enum_1 = require("../../../_common/enums/ValidationMessages.enum");
class CreateStudentRequestDTO {
}
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.NAME, ValidationMessages_enum_1.ValidationType.NOT_EMPTY) }),
    (0, class_validator_1.MaxLength)(25, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.NAME, ValidationMessages_enum_1.ValidationType.MAX_LENGTH, 25) }),
    __metadata("design:type", String)
], CreateStudentRequestDTO.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(25, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.LASTNAME, ValidationMessages_enum_1.ValidationType.MAX_LENGTH, 25) }),
    (0, class_validator_1.IsNotEmpty)({ message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.LASTNAME, ValidationMessages_enum_1.ValidationType.NOT_EMPTY) }),
    __metadata("design:type", String)
], CreateStudentRequestDTO.prototype, "lastname", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.IDENTITY_NUMBER, ValidationMessages_enum_1.ValidationType.NOT_EMPTY) }),
    (0, class_validator_1.IsNumber)({}, { message: (0, ValidationMessages_enum_1.getValidationMessage)(ValidationMessages_enum_1.DtoPrefix.IDENTITY_NUMBER, ValidationMessages_enum_1.ValidationType.MUST_BE_NUMBER) }),
    __metadata("design:type", Number)
], CreateStudentRequestDTO.prototype, "identityNumber", void 0);
exports.CreateStudentRequestDTO = CreateStudentRequestDTO;
//# sourceMappingURL=CreateStudent.request.dto.js.map