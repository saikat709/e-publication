import { NextFunction, Request, Response, Router } from 'express';
import passport from 'passport';
import { passwordResetRequest, validLoginRequest, validRegisterRequest } from '../forms/validateForms';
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
            res.redirect("/dashboard");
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
        await rememberMeLogout(req, res, '/');
    } else {
        res.redirect('/');
    }
});

router.get("/forgot-password", (req, res) => {
    res.render("./auth/sendOtpConfirm");
});

router.get("/change-password", ensureAuthenticated, (req, res)=>{
    res.render("./auth/changePassword", {
        errors: {},
        formData: {},
    });
});

router.post("/send-otp", ensureAuthenticated, (req, res) => {
    if ( !req.session.isOTPSent ){
        // TODO: Send OTP
        req.session.isOTPSent = true;
    }
    console.log(req.session.isOTPSent);
    res.render("./auth/otp", {
        error: req.flash("otp-error")[0],
        formData: req.flash("formData")[0],
    });
});


router.post("/verify-otp", ensureAuthenticated, (req, res) => {
    if ( !req.session.isOTPSent ){
        res.render("./page404", { error: "Page not accessible"} );
    }
    const { otp } = req.body;
    // if otp is verified
    if ( otp && parseInt(otp) === 1000 ){
        res.render("./auth/resetPassword", {
            errors: {},
            formData: req.body,
        });
    } else {
        res.render("./auth/otp", {
            error:"OTP did not match",
            formData: req.body,
        });
    }
});


router.post("/reset-password", ensureAuthenticated, passwordResetRequest, 
    ( req: Request, res: Response ) => {
        res.render("./auth/resetPassword", {
            errors: {},
            formData: req.body,
        });
    }
);


// export default router;
module.exports = router;