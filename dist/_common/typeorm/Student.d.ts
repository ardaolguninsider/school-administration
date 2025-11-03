import { BaseEntity } from "src/_base/entity/base.entity";
import { Class } from "./Class";
import { Parent } from "./Parent";
import { UserStatus as StudentStatus } from "../enums/StudentStatus.enum";
import { ExamResult } from "./ExamResult";
export declare class Student extends BaseEntity {
    firstName: string;
    lastName: string;
    dateOfBirth: Date;
    class: Class;
    status: StudentStatus;
    parents: Parent[];
    results: ExamResult[];
}
