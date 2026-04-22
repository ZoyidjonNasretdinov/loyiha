"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var MailService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailService = void 0;
const common_1 = require("@nestjs/common");
const mailer_1 = require("@nestjs-modules/mailer");
let MailService = MailService_1 = class MailService {
    mailerService;
    logger = new common_1.Logger(MailService_1.name);
    constructor(mailerService) {
        this.mailerService = mailerService;
    }
    async sendVerificationCode(email, code) {
        try {
            this.logger.warn(`=========================================`);
            this.logger.warn(`VERIFICATION CODE FOR ${email}: ${code}`);
            this.logger.warn(`=========================================`);
            await this.mailerService.sendMail({
                to: email,
                subject: 'Email Verification Code',
                text: `Your verification code is: ${code}`,
                html: `<b>Your verification code is:</b><br><h2 style="color: #4A90E2;">${code}</h2>`,
            });
            this.logger.log(`Verification code sent to ${email}`);
        }
        catch (error) {
            this.logger.error(`Failed to send email to ${email}. Error: ${error.message}`);
            this.logger.warn(`Registration will proceed because code is logged above.`);
        }
    }
    async sendWelcomeEmail(email, password) {
        try {
            await this.mailerService.sendMail({
                to: email,
                subject: 'Welcome to Our App',
                text: `Your registration was successful. Your password is: ${password}`,
                html: `<b>Your registration was successful.</b><br>Your password is: <b>${password}</b>`,
            });
            this.logger.log(`Welcome email sent to ${email}`);
        }
        catch (error) {
            this.logger.error(`Failed to send welcome email to ${email}`, error.stack);
        }
    }
};
exports.MailService = MailService;
exports.MailService = MailService = MailService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mailer_1.MailerService])
], MailService);
//# sourceMappingURL=mail.service.js.map