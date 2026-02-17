import { HttpException, HttpStatus, Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import jwt from "jsonwebtoken";

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, _res: Response, next: NextFunction) {
    const time = new Date().toISOString();
    const token = req.headers.authorization?.split(' ')[1];
    console.log('sdgaasdgds',{token})
    if (!token) {
      throw new HttpException("You are not authorized!", HttpStatus.UNAUTHORIZED);
    }

    const decoded = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET
    );

    req.user = decoded;

    console.log(
      `[${time}] ${req.method} ${req.url} - ` +
      `Body: ${JSON.stringify(req.body || {})}`
    );
    next();
  }
}