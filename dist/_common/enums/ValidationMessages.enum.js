"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getValidationMessage = exports.ValidationType = exports.DtoPrefix = void 0;
var DtoPrefix;
(function (DtoPrefix) {
    DtoPrefix["NAME"] = "NAME";
    DtoPrefix["LASTNAME"] = "LASTNAME";
    DtoPrefix["EMAIL"] = "EMAIL";
    DtoPrefix["PHONE"] = "PHONE";
    DtoPrefix["IDENTITY_NUMBER"] = "IDENTITY_NUMBER";
    DtoPrefix["EMAIL_OR_PHONE"] = "EMAIL_OR_PHONE";
    DtoPrefix["PASSWORD"] = "PASSWORD";
    DtoPrefix["USR_TYPE"] = "USR_TYPE";
})(DtoPrefix = exports.DtoPrefix || (exports.DtoPrefix = {}));
var ValidationType;
(function (ValidationType) {
    ValidationType["NOT_EMPTY"] = "NOT_EMPTY";
    ValidationType["MUST_BE_NUMBER"] = "MUST_BE_NUMBER";
    ValidationType["MUST_BE_STRING"] = "MUST_BE_STRING";
    ValidationType["MAX_LENGTH"] = "MAX_LENGTH";
    ValidationType["NOT_VALID"] = "NOT_VALID";
    ValidationType["MIN_LENGTH"] = "MIN_LENGTH";
    ValidationType["NOT_STRONG"] = "NOT_STRONG";
    ValidationType["WRONG_EMAIL_FORMAT"] = "WRONG_EMAIL_FORMAT";
})(ValidationType = exports.ValidationType || (exports.ValidationType = {}));
function getValidationMessage(prefix, validationType, ...args) {
    const message = `${prefix}_${validationType}${args.length > 0 ? '|' + args.join('|') : ''}`;
    return message;
}
exports.getValidationMessage = getValidationMessage;
//# sourceMappingURL=ValidationMessages.enum.js.map