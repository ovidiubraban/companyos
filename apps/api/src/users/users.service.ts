import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { toUserResponse } from './users.mapper';
import { messageResponse } from '../common/responses/message.response';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const users = await this.prisma.user.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
    users.map((user) => {
      return toUserResponse(user);
    });
    return users;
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

  async create(createUserDto: CreateUserDto) {
    try {
      const user = await this.prisma.user.create({
        data: createUserDto,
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
    messageResponse('User deleted');
  }
}
