import { NextFunction, Request, Response, Router } from 'express';
import passport from 'passport';
import { validLoginRequest, validRegisterRequest } from '../middleware/forms/validateForms';
import User   from '../models/User';
import bcrypt from 'bcryptjs';
import ensureAuthenticated from '../middleware/ensureAuthenticated';
import handleRegister from './hanldeRequets/handleRegister';
import { rememberMeLogin, rememberMeLogout } from '../utils/rememberMe';

const router: Router = Router();

router.get("/register", (req, res) => {
    if ( req.isAuthenticated() ){
        res.redirect("/dashboard");
    } else {
        res.render("./auth/register", { errors: {}, formData: req.body });
    }
});

router.post("/register", validRegisterRequest, handleRegister );


router.get("/login",( req: Request, res: Response )=>{
    if ( req.isAuthenticated() ){
        return res.render(req.originalUrl);
    }
    const formData = req.flash("formData");
    res.render("./auth/login", { 
        formData: formData?.length > 0 ? formData[0] : req.body, 
        errors: { } 
    });
});


router.post("/login", validLoginRequest, passport.authenticate("local", {
    // successRedirect: "/auth/login-success",
    failureRedirect: "/auth/login",
    failureFlash: true, 
}), async ( req: Request, res: Response ) => {
        req.flash("formData", req.body);
        req.flash("success", "Successfully logged in");
        if ( !req.body?.rememberMe ){
            res.redirect("/dashboard");
        } else{
            res = await rememberMeLogin(req, res);
            res.redirect("dashboard");
        }
    }
);

router.post("/google", passport.authenticate("google", { 
    scope: [ "profile", "email" ]
}));

router.get("/google/callback", passport.authenticate("google", {
    // successRedirect: "/dashboard",
    failureRedirect: "/",
    failureFlash: true,
}), async ( req: Request, res: Response, next: NextFunction ) => {
    req.flash("success", "Successfully logged in");
    res = await rememberMeLogin(req, res);
    return res.redirect("/dashboard");
});


router.get("/logout", async (req: Request, res: Response) => {
    if ( req.isAuthenticated() ){
        res = await rememberMeLogout(req, res);
    }
    res.redirect('/');
});


router.get("/forget-password", ensureAuthenticated, (req, res) => {
    res.render("./auth/sendOtpConfirm");
});


router.post("/send-otp", ensureAuthenticated, (req, res) => {
    // TODO: Send OTP
    res.render("./auth/otp", {
        error: null,
    });
});


router.post("verify-otp", ensureAuthenticated, (req, res)=>{
    const { otp } = req.body;
    // is otp is verified
    res.render("./auth/resetPassword", {
        errors: {},
        formData: req.body,
    });
    // else 
    res.redirect('/auth/send-otp')
});


router.post("/reset", ensureAuthenticated, (req, res) => {
    res.render("./auth/resetPassword", {
        errors: {},
        formData: req.body,
    });
});

// export default router;
module.exports = router;