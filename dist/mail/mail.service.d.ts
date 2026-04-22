import { MailerService } from '@nestjs-modules/mailer';
export declare class MailService {
    private mailerService;
    private readonly logger;
    constructor(mailerService: MailerService);
    sendVerificationCode(email: string, code: string): Promise<void>;
    sendWelcomeEmail(email: string, password: string): Promise<void>;
}
