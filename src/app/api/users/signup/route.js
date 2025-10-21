import ApiResponse from "@/helpers/ApiResponse";
import { signUpSchema } from "@/schemas/signupSchema";
import { supabase } from "@/supabase";

export async function POST(req){

    const {username, email, password} = await req.json();

    const user = await supabase.from('users').insert([{username, email, password}]).select().single();

    const { data, error } = await supabase.auth.signUp({
        email: d.email,
        password: d.password,
        options: {
            emailRedirectTo: `${process.env.FRONTEND_URL}/login`,
        },
    });

    if(error){
        return new ApiResponse(error.message, null, false, 400);
    }

    return new ApiResponse("Signup successfully. Please verify you email", user, true, 201);
}