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
exports.Student = void 0;
const base_entity_1 = require("../../_base/entity/base.entity");
const Class_1 = require("./Class");
const typeorm_1 = require("typeorm");
const Parent_1 = require("./Parent");
const StudentStatus_enum_1 = require("../enums/StudentStatus.enum");
const ExamResult_1 = require("./ExamResult");
let Student = class Student extends base_entity_1.BaseEntity {
};
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 50, nullable: false }),
    __metadata("design:type", String)
], Student.prototype, "firstName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 50, nullable: false }),
    __metadata("design:type", String)
], Student.prototype, "lastName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], Student.prototype, "dateOfBirth", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Class_1.Class, (element) => element.students),
    __metadata("design:type", Class_1.Class)
], Student.prototype, "class", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: StudentStatus_enum_1.UserStatus, default: StudentStatus_enum_1.UserStatus.ACTIVE }),
    __metadata("design:type", String)
], Student.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => Parent_1.Parent, (element) => element.students),
    __metadata("design:type", Array)
], Student.prototype, "parents", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ExamResult_1.ExamResult, (element) => element.student),
    __metadata("design:type", Array)
], Student.prototype, "results", void 0);
Student = __decorate([
    (0, typeorm_1.Entity)()
], Student);
exports.Student = Student;
//# sourceMappingURL=Student.js.map