import { AppService } from './app.service';
import { BaseResponse } from './_base/response/base.response';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getHello(): BaseResponse<{
        id: number;
        username: string;
    }[]>;
}
