export function generateOTP(length: number) {
    const chars = '123456789'
    let otp = ''
    for (let index = 0; index < length; index++) {

        const i = Math.floor(Math.random() * chars.length)
        otp += chars[i]
    }

    return otp
}


export function getEmailVerifyHtml(otp: string, email: string){
    return `
    <!DOCTYPE html>
    <html lang="en">
    
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Email Verification</title>
        <style>
            * {
                font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
                box-sizing: border-box;
                color: #0A0A0B;
            }
    
            
            section{
                margin: 4rem 0;
            }
            section{
                display: flex;
                align-items: center;
                flex-direction: column;
                justify-content: center;
            }
    
            section img {
                width: 100px;
                height: 90px;
            }
    
            section h2 {
                color: #F68566;
            }
    
            section h1 {
                font-size: xx-large;
            }
            section h3{
                color: white;
                background-color: #0A0A0B;
                padding: 16px 30px;
                border-radius: 5px;
                font-weight: 500;
            }
        </style>
    
    </head>
    
    <body>
        <section>
            <img src="https://res.cloudinary.com/wizcoderr/image/upload/v1714469232/mail-removebg-preview_ienbcd.png" alt="email icon">
            <h2>Verify your email address</h2>
            <p>We have sent email to ${email} to confirm the validity of the email address. After receiving the email use the below OTP to verify your account.</p>
            <h1>${otp}</h1>
            <h3>Copy OTP</h3>
        </section>
    </body>
    
    </html>
    `
}

