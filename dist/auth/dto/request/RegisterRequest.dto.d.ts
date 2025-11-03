import { UserTypes } from "src/_common/enums/UserTypes.enum";
export declare class RegisterRequestDTO {
    email: string;
    phone: string;
    name: string;
    lastname: string;
    password: string;
    userType: UserTypes;
}
