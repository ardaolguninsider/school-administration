import { UserResponse } from "../response/User.response";
import { Manager } from "../typeorm";
export declare class ManagerMapper {
    static toUserDto(parent: Manager): UserResponse;
}
