import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
import type { MailData } from '../util/DataType'
dotenv.config()

const email = process.env.NODE_MAILER_EMAIL || ''
const password = process.env.NODE_MAILER_PASS || ''

// console.log(email)
// console.log(password)

// adding authentication to mailer
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    auth: {
        user: email,
        pass: password
    }
});

export async function sendMail(mailData: MailData) {
    let status = await transporter.sendMail(mailData)
    if(status.pending){
        console.log("Pending");
        return 'pending'
    }else if(status.accepted){
        console.log("Accepted");
        return 'accepted'
    }else{
        console.log("Rejected");
        return 'rejected'
    }
}