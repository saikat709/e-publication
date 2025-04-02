import { NextFunction, Request, Response, Router } from 'express';
import passport from 'passport';
import { validLoginRequest, validRegisterRequest } from '../middleware/forms/validateForms';
import User   from '../models/User';
import bcrypt from "bcryptjs";
import ensureAuthenticated from '../middleware/ensureAuthenticated';

const router: Router = Router();

router.get("/register", (req, res) => {
    if ( req.isAuthenticated() ){
        res.redirect("/dashboard");
    } else {
        res.render("register", { errors: { }, formData: req.body });
    }
});

router.post("/register", validRegisterRequest, async (req: Request, res: Response)=>{
    const { name, email, password } = req.body;
    try {
        const user = await User.findOne({ where: { email } });
        if ( user ){
            console.log("Existing user:", user);
            return res.render("register", { 
                formData: req.body, 
                error_messages: ["This email is already in use"] 
            });
        }
        const password_hash = await bcrypt.hash(password, 10);
        const newUser = await User.create({ name, email, password: password_hash });
        req.flash("success", "Registration successful. Please login.");
        res.redirect("/auth/login");
    } catch( err: any ){
        console.log(err);
        res.render("register",  { error_messages: [ `Some error occured: ${err.message}` ] });
    }
});

router.get("/login",( req: Request, res: Response )=>{
    if ( !req.isAuthenticated() ){
        return res.render("login", { formData: {}, errors: {} });
    }
    const formData = req.flash("formData");
    res.render("login", { 
        formData: formData?.length > 0 ? formData[0] : req.body, 
        errors: {} 
    });
});


router.post("/login",(req: Request, res: Response, next: NextFunction )=>{
    req.flash("formData", req.body);
    next();

}, validLoginRequest, passport.authenticate("local", {
        // successRedirect: "/auth/login-success",
        failureRedirect: "/auth/login",
        failureFlash: true, 

}), ( req: Request, res: Response, next: NextFunction ) => {    
        req.flash("formData", req.body);
        req.flash("success", "Successfully logged in");
        return res.redirect("/dashboard");
    }
);

router.post("/google", passport.authenticate("google", { 
    scope: ["profile", "email"]
}));


router.get("/google/callback", passport.authenticate("google", {
    // successRedirect: "/dashboard",
    failureRedirect: "/",
    failureFlash: true,
}),( req: Request, res: Response, next: NextFunction ) => {
    req.flash("success", "Successfully logged in");
    return res.redirect("/dashboard");
});


router.get("/logout", (req: Request, res: Response) => {
    req.logOut(() => res.redirect('/'));
});


router.get("/forgot-password", ensureAuthenticated, (req, res) => {
    res.render("sendOtpConfirm.");
});


router.get("/send-otp", ensureAuthenticated, (req, res) => {
    // TODO: Send OTP
    res.render("otp", {
        error: null,
    });
});


router.post("verify-otp", ensureAuthenticated, (req, res)=>{
    const { otp } = req.body;
    // is otp is verified
    res.render("resetPassword", {
        errors: {},
        formData: req.body,
    });
    // else 
    res.redirect('/auth/send-otp')
});


router.post("/reset", ensureAuthenticated, (req, res) => {
    res.render("resetPassword", {
        errors: {},
        formData: req.body,
    });
});

// export default router;
module.exports = router;