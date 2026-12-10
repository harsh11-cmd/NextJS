import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";
import User from "@/models/userModel";
import dotenv from "dotenv";
dotenv.config();


export const sendEmail = async({email , emailType , userId}:any)=>{
    try{    
        const hashedToken = await bcrypt.hash(userId.toString(),10);

        if(emailType === "VERIFY"){
            await User.findByIdAndUpdate(userId,{
                verifyToken : hashedToken,
                verifyTokenExpiry : Date.now() + 3600000 // 1 hour
            })
        }
        else if(emailType === "RESET"){
            await User.findByIdAndUpdate(userId,{
                forgotPasswordToken : hashedToken,
                forgotPasswordExpiry : Date.now() + 3600000 // 1 hour
            })
        }

        const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        } 
        });   

        const mailOptions ={
            from: "Auth App <" + process.env.SMTP_USER + ">",
            to: email,
            subject: emailType === "VERIFY" ? "Verify your email" : "Reset your password",
            html: `click <a href="${process.env.DOMAIN}/api/users/verifyEmail?token=${hashedToken}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}. This link will expire in 1 hour.`
        }

        const mailResponse = await transporter.sendMail(mailOptions);
        return mailResponse;

    }
    catch(err){
        console.log(err);
    }
}