import { NextFunction, Request, Response } from "express";
import User from "../models/User";

const ensureIsAdmin = (req: Request, res: Response, next: NextFunction) =>{
    // get user and check is isAdmin
    if ((req.user as User)?.role === "admin" ){
        return res.redirect("/");
    }
    next();
};


export default ensureIsAdmin;