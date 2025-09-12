import {Request, Response, NextFunction} from 'express';
import jwt from 'jsonwebtoken';

export const authenticateToken = (request: Request, response: Response, next: NextFunction) => {
    const authHeader = request.headers['authorization'];
    const token = authHeader?.split(' ')[1];

    if(!token) return response.sendStatus(401);

    jwt.verify(token, process.env.JWT_SECRET as string, (error, user) => {
        if(error) return response.sendStatus(403);
        (request as any).user = user;
        next();
    })
}


