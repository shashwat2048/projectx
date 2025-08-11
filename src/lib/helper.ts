import { verifyToken } from "@/services/jwt";
import db from "@/services/prisma";
import { cookies } from "next/headers";

export async function getUserFromCookies(){
    try{
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;
        if(!token){
            return null;
        }
        const data = verifyToken(token);
        if(!data?.id){
            return null;
        }
        const user = await db.user.findUnique({
            where:{
                id: data?.id as string
            }
        })
        return user;
    }catch(err){
        console.error('failed to get user from cookies:', err);
        return null;
    }
}