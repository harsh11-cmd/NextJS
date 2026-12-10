import {connectDB} from "@/DB/config";
import User from "@/models/userModel";
import {NextRequest , NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";

export const POST = async(request: NextRequest)=>{
    try{
        await connectDB();
        const reqBody = await request.json();
        const {email, password}= reqBody;

        const user = await User.findOne({email: email});
        if(!user){
            return NextResponse.json({
                error: "User does not exist",
                status: 400
            })
        }
        const isValidPass = await bcrypt.compare(password, user.password);
        if(!isValidPass){
            return NextResponse.json({
                error: "Invalid password",
                status: 400
            })
        }
        const tokenData = {
            id: user._id,
            username: user.username,
            email: user.email
        }
        const secretKey = new TextEncoder().encode(process.env.TOKEN_SECRET);

        const token = await new SignJWT(tokenData)
        .setProtectedHeader({alg: "HS256"})
        .setExpirationTime("1d")
        .sign(secretKey);   

        const response = NextResponse.json({
            message: "Login successful",
            token: token,
            status: 200
        })

        response.cookies.set("token", token,{
            httpOnly: true,
            maxAge: 24 * 60 * 60, // 1 day
        })
        return response;

    }
    catch(err){
        console.error(err);
        return NextResponse.json({error : "Internal Server Error"},{status : 500});
    }
}