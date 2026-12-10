import {NextResponse , NextRequest} from "next/server";

export const GET = async(request: NextRequest)=>{
    try{
        const response = NextResponse.json({
            message: "Logout successful",
            status: 200
        })
        response.cookies.set("token", "",{
            httpOnly: true,
            maxAge: 0, // expire the cookie immediately
        })
        return response;
    }
    catch(err){
        console.error(err);
        return NextResponse.json({
            error: "internal server error",
            status: 500
        })
    }
}