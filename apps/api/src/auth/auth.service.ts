import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { UnauthorizedException } from '@nestjs/common';
import { toUserResponse } from '../users/users.mapper';
import argon2 from 'argon2';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  async register(registerUserDto: RegisterUserDto) {
    return await this.usersService.create(registerUserDto);
  }

  async login(loginUserDto: LoginUserDto) {
    const existingUser = await this.usersService.findByEmail(
      loginUserDto.email,
    );
    if (!existingUser) {
      throw new UnauthorizedException('User does not exist');
    }

    const isPasswordValid = await argon2.verify(
      existingUser.passwordHash || '',
      loginUserDto.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return toUserResponse(existingUser);
  }
}
