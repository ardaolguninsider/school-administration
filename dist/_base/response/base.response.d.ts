export declare class BaseResponse<T> {
    data: T;
    success: boolean;
    message: string;
    constructor(data: T, message: string, success: boolean);
}
