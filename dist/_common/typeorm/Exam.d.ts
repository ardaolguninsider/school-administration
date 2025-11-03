import { BaseEntity } from "src/_base/entity/base.entity";
import { Lesson } from "./Lesson";
import { ExamResult } from "./ExamResult";
export declare class Exam extends BaseEntity {
    name: string;
    lesson: Lesson;
    date: Date;
    results: ExamResult[];
}
