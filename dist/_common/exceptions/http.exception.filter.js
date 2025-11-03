"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const base_response_1 = require("../../_base/response/base.response");
const ResponseMessages_enum_1 = require("../enums/ResponseMessages.enum");
const ValidationMessages_enum_1 = require("../enums/ValidationMessages.enum");
let HttpExceptionFilter = class HttpExceptionFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        const status = exception.getStatus();
        const prefixList = Object.values(ValidationMessages_enum_1.DtoPrefix);
        const validationMessages = prefixList.find(prefix => {
            return (exception.message && exception.message.startsWith(prefix));
        });
        if (validationMessages) {
            response
                .status(status)
                .json(new base_response_1.BaseResponse(null, exception.message, false));
        }
        else {
            var responseMessage;
            switch (status) {
                case 404:
                    responseMessage = ResponseMessages_enum_1.ResponseMessages.NOT_FOUND;
                    break;
                case 500:
                    responseMessage = ResponseMessages_enum_1.ResponseMessages.INTERNAL_SERVER_ERROR;
                    break;
                case 401:
                    responseMessage = ResponseMessages_enum_1.ResponseMessages.UNAUTH;
                    break;
                default:
                    responseMessage = ResponseMessages_enum_1.ResponseMessages.BAD_GATEWAY + '|' + exception.message;
                    break;
            }
            response
                .status(status)
                .json(new base_response_1.BaseResponse(null, responseMessage, false));
        }
    }
};
HttpExceptionFilter = __decorate([
    (0, common_1.Catch)(common_1.HttpException)
], HttpExceptionFilter);
exports.HttpExceptionFilter = HttpExceptionFilter;
//# sourceMappingURL=http.exception.filter.js.map