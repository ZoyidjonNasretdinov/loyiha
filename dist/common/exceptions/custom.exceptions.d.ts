import { HttpException } from '@nestjs/common';
export declare class UserAlreadyExistsException extends HttpException {
    constructor();
}
export declare class InvalidCredentialsException extends HttpException {
    constructor();
}
export declare class UserNotFoundException extends HttpException {
    constructor();
}
export declare class MailSendException extends HttpException {
    constructor();
}
