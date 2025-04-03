import 'express-session';

declare module "express-session" {
    interface SessionData {
        isLoggedIn?: boolean;
        isOTPSent?: boolean;
    }
}

// or
// ( req.session as any ).otpIsSent = true;