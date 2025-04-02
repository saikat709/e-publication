import { NextFunction, Request, Response } from "express";

const getFlashedMessages = ( req: Request, res: Response, next: NextFunction ) => {
    res.locals.success_messages = req.flash("success");
    res.locals.error_messages   = req.flash("error");
    next();
};


export default getFlashedMessages;