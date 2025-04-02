import { Request, Response, NextFunction } from "express";

const ensureAuthenticated = (req: Request, res: Response, next: NextFunction ) => {
    if ( req.isAuthenticated() ){
        res.locals.user = req.user;
        return next();
    }
    res.redirect('/auth/login')
};

export default ensureAuthenticated;