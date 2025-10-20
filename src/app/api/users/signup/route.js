import ApiResponse from "@/helpers/ApiResponse";
import { signUpSchema } from "@/schemas/signupSchema";
import { supabase } from "@/supabase";

export async function POST(req){

    const {username, email, password} = await req.json();

    const d = {
        username,
        email,
        password,
    }

    const result = signUpSchema.safeParse(d);

    if(!result.success) {
        return new ApiResponse(result.error.issues[0].message, null, false, 400);
    }

    
    const usernameExists = await supabase.from('users').select('*').eq('username', username).single();

    if(usernameExists.data){
        return new ApiResponse("Username already exists", null, false, 400);
    }

    const emailExists = await supabase.from('users').select('*').eq('email', email).single();

    if(emailExists.data){
        return new ApiResponse("Email already exist", null, false, 400);
    }

    const user = await supabase.from('users').insert([{username, email, password}]).select().single();

    return new ApiResponse("Signup successfully. Please verify you email", user.data, true, 201);
}