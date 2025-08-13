import {
  Body,
  Controller,
  Delete,
  Get,
  Query,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from 'src/dto/create-user.dto';
import { UpdateUserDto } from 'src/dto/update-user.dto';
import { AuthGuard } from '@nestjs/passport';
import { User } from 'src/entities/user.entity';
import { AuthUser } from '../auth/auth';
@UseGuards(AuthGuard('jwt'))
@Controller('api/users')
export class UserController {
  constructor(private userService: UserService) {}

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Post('pagination')
  async pagination(
    @Query('page', new ParseIntPipe({ optional: true })) page?: number,
    @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
  ) {
    return this.userService.pagination(page, limit);
  }

  @Get('current-user')
  async currentUser(): Promise<User> {
    return await this.userService.findOne(AuthUser.id);
  }

  @Get(':userId') //  /users/:userId
  findOne(@Param('userId', ParseIntPipe) userId: number) {
    return this.userService.findOne(userId);
  }

  @Post('/save') // POST
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Put('/submit/:userId') // PUT
  async submit(@Param('userId', ParseIntPipe) userId: number) {
    const user = await this.userService.findOne(userId);
    user.status = 'submitted';
    return this.userService.updateStatus(user);
  }

  @Put('/cancel/:userId') // PUT
  async cancel(@Param('userId', ParseIntPipe) userId: number) {
    const user = await this.userService.findOne(userId);
    user.status = 'draft';
    return this.userService.cancel(user);
  }

  @Put('/update/:userId') // PUT
  update(
    @Body() updateUserDto: UpdateUserDto,
    @Param('userId', ParseIntPipe) userId: number,
  ) {
    return this.userService.update(updateUserDto, userId);
  }

  @Delete(':userId') //  /users/:userId
  delete(@Param('userId', ParseIntPipe) userId: number) {
    return this.userService.delete(userId);
  }
}
