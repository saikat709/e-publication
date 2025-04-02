import { NextFunction, Response, Request } from "express";


const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.log(err.stack);
    if ( err ){
        console.log(err.message);
        res.status(500).send("Something went wrong.");
    }
    next();
}

export default errorHandler;