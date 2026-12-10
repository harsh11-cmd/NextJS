import {connectDB} from "@/DB/config";
import User from "@/models/userModel";
import {NextRequest , NextResponse} from "next/server";

export async function POST(req: NextRequest) {
    try{
        await connectDB();
        const {token} = await req.json();

        const user = await User.findOne({
            verifyToken: token,
            verifyTokenExpiry: {$gt: Date.now()}
        })
        if(!user){
            return NextResponse.json({
                error : "Invalid or expired token",
                status: 400
            })
        }
        await User.findByIdAndUpdate(user._id,{
            isVerified : true,
            verifyToken : undefined,
            verifyTokenExpiry : undefined
        })
        await user.save();

        return NextResponse.json({
            message : "Email verified successfully",
            status : 200
        })
    }
    catch(err){
        console.error(err);
        return NextResponse.json({error : "Internal Server Error"},{status : 500});
    }
}