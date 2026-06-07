import {
  Injectable,
  ConflictException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { toUserResponse } from './users.mapper';
import { messageResponse } from '../common/responses/message.response';
import argon2 from 'argon2';
import { AuthenticatedUser } from '../auth/types/authenticated-user.type';
import { UserRole } from '../../generated/prisma/enums';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const users = await this.prisma.user.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
    const usersResponse = users.map((user) => {
      return toUserResponse(user);
    });
    return usersResponse;
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!user) {
      throw new NotFoundException('Couldnt find user');
    }

    return toUserResponse(user);
  }

  async findOneForRequester(id: string, requester: AuthenticatedUser) {
    if (requester.role == UserRole.MEMBER && requester.userId != id) {
      throw new ForbiddenException('You dont have access to this user');
    }

    return await this.findOne(id);
  }

  async findByEmail(email: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (!user) {
      throw new NotFoundException('Didnt find user');
    }

    return user;
  }

  async create(createUserDto: CreateUserDto) {
    try {
      const passwordHash = await argon2.hash(createUserDto.password);
      const user = await this.prisma.user.create({
        data: {
          email: createUserDto.email,
          firstName: createUserDto.firstName,
          lastName: createUserDto.lastName,
          passwordHash: passwordHash,
        },
      });

      return toUserResponse(user);
    } catch (exception) {
      if (
        exception instanceof PrismaClientKnownRequestError &&
        exception.code === 'P2002'
      ) {
        throw new ConflictException('EMAIL ALREADY EXISTS');
      }

      throw exception;
    }
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    await this.findOne(id);

    if (updateUserDto.email) {
      const check = await this.prisma.user.findUnique({
        where: {
          email: updateUserDto.email,
        },
      });
      if (check && check.id !== id) {
        throw new ConflictException(
          'Cannot update because email already exists',
        );
      }
    }

    const user = await this.prisma.user.update({
      where: {
        id: id,
      },
      data: updateUserDto,
    });

    return toUserResponse(user);
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.user.delete({
      where: {
        id,
      },
    });
    return messageResponse('User deleted');
  }
}
