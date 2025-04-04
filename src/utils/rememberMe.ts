import crypto from 'crypto';
import RememberMe from '../models/RememberMe';
import { NextFunction, Request, Response } from 'express';
import User from '../models/User';
import { REMEMBER_ME, REMEMBER_ME_LIFETIME } from './constants';


export const generateAndSaveRememberMeToken = async (userId : number) => {
    const token = crypto.randomBytes(32).toString("hex");
    // TODO: Check if the token does not exists already
    const savedToken = await RememberMe.create({
        token,
        userId
    });
    return savedToken.token;
};

export const rememberMeLogin = async ( req: Request, res: Response ) => {
    const userId = ( req.user as User )?.id;
    const token = await generateAndSaveRememberMeToken(userId);
    res.cookie(REMEMBER_ME, token, {
        path: "/",
        httpOnly: true,
        maxAge: REMEMBER_ME_LIFETIME,
    });
    return res;
};

export const rememberMeLogout =  async ( req: Request, res: Response, targetPath: string ) => {
    const userId = ( req.user as User )?.id;
    const savedToken = await RememberMe.findOne({ where: { userId } });
    await savedToken?.destroy();
    res.clearCookie(REMEMBER_ME);
    
    req.logOut((err) => {
        if ( err ) return res.status(500).render("page404", {
            error: err,
        });
        return res.redirect(targetPath);
    });
};


export const loginFromRememberToken = async ( req: Request, res: Response, next: NextFunction ) => {
    if ( req.isAuthenticated() ) return next();
    const token = req.cookies.remember_me; // "remember_me"
    if (!token) return next();

    const storedToken = await RememberMe.findOne({ 
        where: { token },
        include: { model: User, as: "user" }
    });
    if (!storedToken) return next();

    const user = (storedToken as any).user;
    if (!user) return next();

    req.logIn(user, (err) => {
        if (err) return next(err);
        next();
    });
};