import { BaseResponse } from "src/_base/response/base.response";
import { UserResponse } from "src/_common/response/User.response";
export declare class RegisterResponse {
    accessToken: string;
    refreshToken: string;
    user: UserResponse;
}
export declare class RegisterResponseDTO extends BaseResponse<RegisterResponse> {
    data: RegisterResponse;
}
