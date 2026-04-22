"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailSendException = exports.UserNotFoundException = exports.InvalidCredentialsException = exports.UserAlreadyExistsException = void 0;
const common_1 = require("@nestjs/common");
class UserAlreadyExistsException extends common_1.HttpException {
    constructor() {
        super('User with this email already exists', common_1.HttpStatus.CONFLICT);
    }
}
exports.UserAlreadyExistsException = UserAlreadyExistsException;
class InvalidCredentialsException extends common_1.HttpException {
    constructor() {
        super('Invalid email or password', common_1.HttpStatus.UNAUTHORIZED);
    }
}
exports.InvalidCredentialsException = InvalidCredentialsException;
class UserNotFoundException extends common_1.HttpException {
    constructor() {
        super('User not found', common_1.HttpStatus.NOT_FOUND);
    }
}
exports.UserNotFoundException = UserNotFoundException;
class MailSendException extends common_1.HttpException {
    constructor() {
        super('Failed to send email', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
exports.MailSendException = MailSendException;
//# sourceMappingURL=custom.exceptions.js.map