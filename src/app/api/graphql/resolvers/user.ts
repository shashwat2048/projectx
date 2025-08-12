import { getUserFromCookies } from "@/lib/helper";
import { signToken } from "@/services/jwt";
import db from "@/services/prisma";
import { cookies } from "next/headers";
import { RoleType } from "../../../../../generated/prisma";

export async function loginUser(_:any , args:{
    userCred: string,
    password: string
}){
    const { userCred, password } = args;
        try {
            const cookieStore = await cookies();
            const user = await db.user.findFirst({
                where: {
                    OR: [
                        { username: userCred },
                        { email: userCred }
                    ]
                }
            });
            
            if (!user){
                return false;
            }
            if( user.password === password){
               const token = signToken({id: user.id});
               if (token) {
                   cookieStore.set("token", token);
                   return true;
               }
               return false;
            }
            
        } catch (error) {
            console.error('Login error:', error);
            return false;
        }
}

export async function createUser(_:any , args:{
    name: string,
    username: string,
    password: string,
    email: string,
    role: RoleType,
}){
    try{
        const currentUser = await getUserFromCookies();
        if(currentUser?.role !== 'admin'){
            return null;
        }
        const user = await db.user.create({
            data: {
                ...args,
                role: args.role
            }
        })
        return user
    }catch(err){
        console.error('failed to create user:', err);
        return null;
    }
}

export async function currentUser(_:any , args:{}){
    try{
        const user = await getUserFromCookies();
        return user;
    }catch(err){
        console.error('failed to get current user:', err);
        return null;
    }
}

export async function getUser(_:any, args:{
    id:string
}){
    try{
        const {id} = args;
        const user = await db.user.findUnique({
            where:{
                id
            }
        })
        if(!user){
            return null;
        }
        return user;
    }catch(err){
        console.error(err);
        return null;
    }
}

export async function updateUserRole(_:any, args:{
    userId: string,
    role: RoleType,
}){
    try{
        console.log('updateUserRole args:', args); // Add this line to debug
        const currentUser = await getUserFromCookies();
        if(currentUser?.role !== 'admin'){
            return false;
        }
        const {userId, role} = args;
        console.log('userId:', userId, 'role:', role); // Add this line to debug
        await db.user.update({
            where:{
                id: userId
            },
            data:{
                role
            }
        })
        return true;
    }catch(err){
        console.error('failed to update user role:', err);
        return false;
    }
}

export async function updateUserProfile(_:any, args:{
    userId: string,
    username: string,
    name: string,
    email: string,
    avatar: string,
}){
    try{
        const currentUser = await getUserFromCookies();
        if(currentUser?.role !== 'admin' && currentUser?.id !== args.userId){
            return false;
        }
        const {userId, username, name, email, avatar} = args;
        await db.user.update({
            where:{
                id: userId
            },
            data:{
                username,
                name,
                email,
                avatar,
            }
        })
        return true;
    }catch(err){
        console.error('failed to update user profile:', err);
        return false;
    }
}

export async function deleteUser(_:any, args:{
    userId: string,
}){
   try{
        const currentUser = await getUserFromCookies();
        const {userId} = args;
        if(currentUser?.role !== "admin" && currentUser?.id !== userId){
            return false;
        }
        await db.user.delete({
            where:{
                id:userId
            }
        })
        return true;
   }catch(err){
        console.log("error deleting user", err);
        return false;
   }
}

export async function getAllUsers(_:any, args:{
    role: RoleType
}){
    try{
        const currentUser = await getUserFromCookies();
        if(currentUser?.role !== "admin"){
            return null;
        }
        const {role} = args;
        let users = null;
        if(role){
            users = await db.user.findMany({
                where:{
                    AND: [
                        { role: role },
                        { role: { not: "admin" } }
                    ]
                }
            })
        }
        else{
            users = await db.user.findMany({
                where:{
                    role:{
                        not: "admin"
                    }
                }
            })
        }
        return users;
    }catch(err){
        console.log("error getting all users", err);
        return null;
    }
}
