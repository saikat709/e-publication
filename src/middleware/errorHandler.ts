import { NextFunction, Response, Request } from "express";


const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.log(err?.message);
    if ( err ){
        console.log("Error: ", req.statusCode, req.path, err.message );
        res.status(500).render("page404", {
            error: err.message,
        });
    }
    next();
}

export default errorHandler;