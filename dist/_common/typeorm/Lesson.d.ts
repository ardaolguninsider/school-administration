import { BaseEntity } from "src/_base/entity/base.entity";
import { Exam } from "./Exam";
export declare class Lesson extends BaseEntity {
    name: string;
    exams: Exam[];
}
