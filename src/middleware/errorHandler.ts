import { NextFunction, Response, Request } from "express";


const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    if ( err ){
        console.log(err.message);
        res.status(500).render("404", {
            error: err.message,
        });
    }
    next();
}

export default errorHandler;