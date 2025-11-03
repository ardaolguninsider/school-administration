"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParentMapper = void 0;
const User_response_1 = require("../response/User.response");
class ParentMapper {
    static toUserDto(parent) {
        var userResponse = new User_response_1.UserResponse();
        userResponse.id = parent.id;
        userResponse.name = parent.name;
        userResponse.lastname = parent.lastname;
        userResponse.email = parent.email;
        userResponse.phone = parent.phone;
        return userResponse;
    }
}
exports.ParentMapper = ParentMapper;
//# sourceMappingURL=Parent.mapper.js.map