import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class HealthService {
  constructor(private readonly configService: ConfigService) {}

  getHealthStatus() {
    return {
      status: 'ok',
      service: 'companyos-api',
      environment: this.configService.get<string>('NODE_ENV'),
    };
  }
}
