import { Student } from "./Student";
import { BaseEntity } from "src/_base/entity/base.entity";
export declare class Class extends BaseEntity {
    name: string;
    code: string;
    description: string;
    students: Student[];
}
