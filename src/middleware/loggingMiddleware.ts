import { NextFunction, Request, Response } from "express";

const loggingMiddleware = (req: Request, res: Response, next: NextFunction) =>{
    const { originalUrl, baseUrl, method } = req;
    console.log(`DEBUG: baseUrl: ${baseUrl} originalUrl: ${originalUrl} method: ${method}`);
    next();
};

export default loggingMiddleware;