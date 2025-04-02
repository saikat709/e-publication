import OTP from "../models/OTP";

const isOtpValid = async (otp: number) => {
    const existingOtp =  await OTP.findOne({
        where: { value: otp } 
    });
    return !existingOtp;
};

const generateOtp = async ( save: boolean ) => {
    let otp = Math.random();
    while( !(await isOtpValid(otp)) ){
        otp = Math.random();
    }
    const previousOtps = await OTP.findAll({
        where: {
            createdOn: { 
                // new Date()   
            }
        }
    })
    const savedOtp = await OTP.create({
        value: otp,
    });
    return savedOtp;
};


export default generateOtp;