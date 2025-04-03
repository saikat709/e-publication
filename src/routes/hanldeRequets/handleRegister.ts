import { Request, Response } from "express";
import User from "../../models/User";
import bcrypt from 'bcryptjs';

const handleRegister = async (req: Request, res: Response)=>{
    const { name, email, password } = req.body;
    try {
        const user = await User.findOne({ where: { email } });
        if ( user ){
            console.log("Existing user:", user);
            return res.render("./auth/register", { 
                formData: req.body, 
                error_messages: ["This email is already in use"],
                errors: {},
            });
        }
        const password_hash = await bcrypt.hash(password, 10);
        const newUser = await User.create({ name, email, password: password_hash });
        req.flash("success", "Registration successful. Please login.");
        req.flash("formData"); // remove the registration data before redirecting to login
        res.redirect("/auth//login");
    } catch( err: any ){
        console.log(err);
        res.render("register",  { 
            error_messages: [ `Some error occured: ${err.message}` ],
            formData: {},
            errors: {},
        });
    }
};

export default handleRegister;