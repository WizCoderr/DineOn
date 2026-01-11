import { Router,type Request,type Response } from "express";
import {sendMail} from "../controllers/mail.controller";
import bcrypt from "bcrypt";
import { generateOTP, getEmailVerifyHtml } from "../util/OtpWork";
import { ApiResponse } from "../util/ApiResponse";
import { ApiError } from "../util/ApiError";

const mail = Router();

const email= process.env.NODE_MAILER_EMAIL;
const pass = process.env.NODE_MAILER_PASS;

mail.post('/send-otp',async(req:Request,res:Response)=>{
    try {
        let senderMail = process.env.NODE_MAILER_EMAIL;
    const userMail = req.body.mail;
    const otp = generateOTP(4)
    const otpHash = bcrypt.hashSync(otp,10)
    sendMail({
        from: senderMail?.toString,
        to: userMail,
        subject:`Confirm Your Account Registration: ${userMail}`,
        html:getEmailVerifyHtml(otp,userMail)
    })
    res.status(200).json(new ApiResponse(200,otpHash,"Otp Sent Successfully"))
    } catch (error:any) {
        res.status(400).json(new ApiError(400,"Otp not sent"))
    }
})

export default mail;
