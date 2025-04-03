import crypto from 'crypto';
import RememberMe from '../models/RememberMe';
import e, { Request, Response } from 'express';
import User from '../models/User';
import { REMEMBER_ME, REMEMBER_ME_LIFETIME } from './constants';


const generateRememberMeToken = async (userId : number) => {
    const token = crypto.randomBytes(32).toString("hex");
    const savedToken = await RememberMe.create({
        token,
        userId
    });
    return savedToken.token;
};

const deleteRememberMeToken = async (userId : number) => {

    const savedToken = await RememberMe.findOne({
        where: { userId }
    });
    await savedToken?.destroy();

};


export const rememberMeLogin = async ( req: Request, res: Response ) => {
    const userId = ( req.user as User )?.id;
    const token = await generateRememberMeToken(userId);
    res.cookie(REMEMBER_ME, token, {
        path: "/",
        httpOnly: true,
        maxAge: REMEMBER_ME_LIFETIME,
    });
    return res;
};

export const rememberMeLogout =  async ( req: Request, res: Response ) => {
    const userId = ( req.user as User )?.id;
    const token = await deleteRememberMeToken(userId);
    res.clearCookie(REMEMBER_ME);
    req.logOut((err)=>{
       res.status(500).render("page404", {
        error: err,
       });
    });
    return res;
};