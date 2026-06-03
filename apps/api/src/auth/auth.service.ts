import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { UnauthorizedException } from '@nestjs/common';
import { toUserResponse } from '../users/users.mapper';
import { JwtService } from '@nestjs/jwt';
import argon2 from 'argon2';
import type { AuthenticatedUser } from './types/authenticated-user.type';
@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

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
      (existingUser.passwordHash as string) || '',
      loginUserDto.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const accessToken = await this.jwtService.signAsync({
      sub: existingUser.id,
      email: existingUser.email,
      role: existingUser.role,
    });

    return {
      user: toUserResponse(existingUser),
      accessToken,
    };
  }

  async getMe(user: AuthenticatedUser) {
    const found = this.usersService.findOne(user.userId);
    // NotFoundException already handles by this.usersService.findOne
    return found;
  }
}
