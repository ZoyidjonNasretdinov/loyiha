import {
  Injectable,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserService } from '../users/user.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { VerifyDto } from './dto/verify.dto';
import {
  UserAlreadyExistsException,
  InvalidCredentialsException,
} from '../common/exceptions/custom.exceptions';
import { MailService } from '../mail/mail.service';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
    private mailService: MailService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { email, password, firstName, lastName } = registerDto;

    const existingUser = await this.userService.findByEmail(email);
    if (existingUser) {
      throw new UserAlreadyExistsException();
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationCode = Math.floor(
      100000 + Math.random() * 900000,
    ).toString();

    const user = await this.userService.create({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      verificationCode,
      isVerified: false,
    });

    await this.mailService.sendVerificationCode(email, verificationCode);

    return {
      message:
        'Registration successful. Please check your email for verification code.',
      email: user.email,
    };
  }

  async verify(verifyDto: VerifyDto) {
    const { email, code } = verifyDto;
    const user = await this.userService.findByEmail(email);

    if (!user) {
      throw new BadRequestException('User not found');
    }

    if (user.verificationCode !== code) {
      throw new BadRequestException('Invalid verification code');
    }

    await this.userService.verifyUser(email);

    return {
      message: 'Email successfully verified. You can now login.',
    };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new InvalidCredentialsException();
    }

    if (!user.isVerified) {
      throw new ForbiddenException('Please verify your email first');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new InvalidCredentialsException();
    }

    // Access _id for JWT sub and cast to string to avoid TS errors
    const payload = { sub: (user as any)._id.toString(), email: user.email };
    const {
      password: _,
      verificationCode: __,
      ...userWithoutPassword
    } = (user as any).toObject();

    return {
      access_token: await this.jwtService.signAsync(payload),
      user: userWithoutPassword,
    };
  }
}
