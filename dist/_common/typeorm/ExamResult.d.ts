import { BaseEntity } from "src/_base/entity/base.entity";
import { Exam } from "./Exam";
import { Student } from "./Student";
export declare class ExamResult extends BaseEntity {
    exam: Exam;
    student: Student;
    score: number;
}
