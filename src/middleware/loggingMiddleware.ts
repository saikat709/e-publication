import { NextFunction, Request, Response } from "express";

const loggingMiddleware = (req: Request, res: Response, next: NextFunction) =>{
    const { originalUrl, method } = req;
    console.log(`REQUEST INFO: url: ${originalUrl} method: ${method}`);
    next();
};

export default loggingMiddleware;