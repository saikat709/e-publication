import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";
import { 
    loginPageValidators, 
    passwordChangeValidators, 
    passwordResetValidators, 
    registerPageValidators
} from "./formValidators";


const validate = ( viewName: string) => {
    return ( req: Request, res: Response, next: NextFunction ) => {
        const errs = validationResult(req);
        req.flash("formData", req.body);
        if ( !errs.isEmpty() ) {
            const formData = req.body;
            let errors = {};
            
            errs.array().forEach( err => {
                errors = {
                    ...errors,
                    [Object(err)?.path]: err?.msg,
                }
            });
            return res.status(400).render(viewName, { formData, errors });
        }
        next();
    }
};

export const validLoginRequest = [ ...loginPageValidators, validate('./auth/login')];
export const validRegisterRequest = [ ...registerPageValidators, validate('./auth/register')];
export const passwordResetRequest = [ ...passwordResetValidators, validate('./auth/resetPassword')];
export const passwordChangeRequest = [ ...passwordChangeValidators, validate('./auth/changePassword')];
