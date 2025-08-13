import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  private userId: number;
  getHello(): string {
    return 'Hello World!';
  }
  setUserId(userId: number): void {
    this.userId = userId;
  }
  getUserId(): number {
    return this.userId;
  }
}
