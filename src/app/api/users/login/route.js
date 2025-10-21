import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";
import { signInSchema } from "@/schemas/signinSchema";

export async function POST(req){
    const {email, password} = await req.json();

    const d = {
        email,
        password,
    }

    const result = signInSchema.safeParse(d);

    if(!result.success) {
        return new ApiResponse(result.error.issues[0].message, null, false, 400);
    }

    
    const emailExists = await supabase.from('users').select('*').eq('email', email).single();

    if(!emailExists.data){
        return new ApiResponse("User does not exists", null, false, 400);
    }

    const { data, error } = await supabase.auth.signInWithPassword({
        email: d.email,
        password: d.password,
    });

    if(error){
        return new ApiResponse(error.message, null, false, 400);
    }

    return new ApiResponse("Login successful", data, true, 200);
}