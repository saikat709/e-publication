import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";
import { 
    loginPageValidators, 
    passwordResetValidators, 
    registerPageValidators 
} from "./formValidators";


const validate = ( viewName: string) => {
    return ( req: Request, res: Response, next: NextFunction ) => {
        const errs = validationResult(req);
        // console.log("Inside validator:", req.body, errs.array());
        
        if ( !errs.isEmpty() ) {
            const formData = req.body;
            let errors = {};
            
            errs.array().forEach( err => {
                errors = {
                    ...errors,
                    [Object(err)?.path]: err?.msg,
                }
            });
            // console.log("ERRORS", errors, formData);
            return res.status(400).render(viewName, { formData, errors });
        }
        next();
    }
};

export const validLoginRequest    = [ ...loginPageValidators,     validate('login')];
export const validRegisterRequest = [ ...registerPageValidators,  validate('register')];
export const passwordResetRequest = [ ...passwordResetValidators, validate('resetPassword')];