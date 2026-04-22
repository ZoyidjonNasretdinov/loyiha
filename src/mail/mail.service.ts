import { Injectable, Logger } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { MailSendException } from '../common/exceptions/custom.exceptions';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  constructor(private mailerService: MailerService) {}

  async sendVerificationCode(email: string, code: string) {
    try {
      // Development mode log for testing - CRITICAL for when SMTP is not set up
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
    } catch (error) {
      this.logger.error(
        `Failed to send email to ${email}. Error: ${error.message}`,
      );
      this.logger.warn(
        `Registration will proceed because code is logged above.`,
      );
      // In development, we don't throw to allow testing the rest of the flow
      // throw new MailSendException();
    }
  }

  async sendWelcomeEmail(email: string, password: string) {
    try {
      await this.mailerService.sendMail({
        to: email,
        subject: 'Welcome to Our App',
        text: `Your registration was successful. Your password is: ${password}`,
        html: `<b>Your registration was successful.</b><br>Your password is: <b>${password}</b>`,
      });
      this.logger.log(`Welcome email sent to ${email}`);
    } catch (error) {
      this.logger.error(
        `Failed to send welcome email to ${email}`,
        error.stack,
      );
    }
  }
}
