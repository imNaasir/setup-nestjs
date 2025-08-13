import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserController } from './modules/user/user.controller';
import { UserModule } from './modules/user/user.module';
import { AuditTrail } from './entities/audit-trail.entity'; // Import AuditTrail entity
import { AuthController } from './modules/auth/auth.controller';
import { AuthModule } from './modules/auth/auth.module';
import { CustomersController } from './modules/customers/customers.controller';
import { CustomersModule } from './modules/customers/customers.module';
import { SeedsModule } from './seeds/seeds.module';
import { AccountsController } from './modules/accounts/accounts.controller';
import { AccountsModule } from './modules/accounts/accounts.module';
import { GlobalTraitsModule } from './helpers/global/global-traits.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'nestjs',
      synchronize: true,
      retryAttempts: 0,
      autoLoadEntities: true,
      entities: [AuditTrail], // Add the AuditTrail entity here
    }),
    GlobalTraitsModule,
    AuthModule,
    // TypeOrmModule.forFeature([UserRepository]),
    UserModule,
    CustomersModule,
    SeedsModule,
    AccountsModule,
    // SeedsModule,
  ],
  controllers: [
    AppController,
    UserController,
    AuthController,
    CustomersController,
    AccountsController,
  ],
  providers: [AppService],
})
export class AppModule {}
