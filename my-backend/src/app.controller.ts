import { Controller, Post, Body, Res, Get } from '@nestjs/common';
import type { Response } from 'express';

class LoginDto {
  email: string;
  password: string;
}

@Controller()
export class AppController {
  @Post('login')
  async login(@Body() loginDto: LoginDto, @Res() res: Response) {
    const { email, password } = loginDto;
    // K={"sai@123.com":"sai123","chandu@12.com":"chandu9398"}
    // for i in k.items():

    if (email === 'test@example.com' && password === 'password123') {
      return res.status(200).json({ message: 'Login successful', token: 'fake-jwt-token' });
    }

    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Add this new route handler:
  @Get('hello')
  hello() {
    return 'Hello World';
  }
}






