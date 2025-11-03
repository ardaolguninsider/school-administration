import { UserResponse } from "../response/User.response";
import { Parent } from "../typeorm";
export declare class ParentMapper {
    static toUserDto(parent: Parent): UserResponse;
}
