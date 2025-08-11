import jwt from "jsonwebtoken";

type Payload = {
    id: string;
}

export function signToken(payload: Payload){
    try{
        const token =  jwt.sign(payload, process.env.JWT_SECRET as string);
        return token;
    }catch(err){
        console.error(err);
        return null;
    }
}

export function verifyToken(token : string){
    try{
        const data = jwt.verify(token, process.env.JWT_SECRET as string);
        return data as Payload;
    }catch(err){
        console.error(err);
        return null;
    }
}
