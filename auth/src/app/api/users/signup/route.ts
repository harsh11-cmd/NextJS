import {connectDB} from "@/DB/config";
import User from "@/models/userModel";
import {NextRequest , NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import {sendEmail} from "@/helpers/mailer";


export const POST = async(request : NextRequest)=>{
    try{
        await connectDB();
        const reqBody = await request.json();
        const {username , email , password} = reqBody;
        console.log(reqBody);

        const existingUser = await User.findOne({email : email});
        if(existingUser){
            return NextResponse.json({
                error : "User already exists",
                status : 400
            })
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password , salt);

        const newUser = new User({
            username,
            email,
            password : hashedPassword
        });

        await newUser.save();
        console.log(newUser);

        // send verification email to user
        const emailResponse = await sendEmail({email : email , emailType : "VERIFY" , userId : newUser._id});

        return NextResponse.json({
            message : "User created successfully",
            status : 201
        })

    }
    catch(err){
        console.error(err);
        return NextResponse.json({error : "Internal Server Error"},{status : 500});
    }
}