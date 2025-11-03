import { BaseEntity } from "src/_base/entity/base.entity";
import { Student } from "./Student";
export declare class Parent extends BaseEntity {
    name: string;
    lastname: string;
    email: string;
    phone: string;
    password: string;
    students: Student[];
}
