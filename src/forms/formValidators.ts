import { body } from "express-validator";

export const loginPageValidators = [
    body("email").notEmpty().isEmail().withMessage("A valid email is required"),
    body("password").notEmpty().isLength({min:6}).withMessage("Password length is minumum 6"),
];

export const registerPageValidators = [
    body("name").notEmpty().withMessage("Having a name is nice"),
    body("email").isEmail().withMessage("Please use a valid email"),
    body("password").isLength({min: 6}).notEmpty().withMessage("Password is required."),
    body("confirmPassword").custom((value, { req }) => {
        if (value !== req.body.password){
            throw new Error("Passwords must match.");
        }
        return true;
    }),
];

export const passwordChangeValidators = [
    body("oldPassword").notEmpty().isLength({min:6}).withMessage("Must enter old password"),
    body("newPassword").notEmpty().isLength({min:6}).withMessage("Enter a not empty passsword of atleast 6 characters"),
    body("newPasswordConfirm").notEmpty().custom((value, { req }) => {
        if ( value !== req.body.password ){
            throw new Error("Passwords did not match");
        }
        return true;
    })
];

export const passwordResetValidators = [
    body("newPassword").notEmpty().isLength({min:6}).withMessage("Enter a not empty passsword of atleast 6 characters"),
    body("newPasswordConfirm").notEmpty().custom((value, { req }) => {
        if ( value !== req.body.password ){
            throw new Error("Passwords did not match");
        }
        return true;
    })
];