import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req){
    const {email, password} = await req.json();

    const { data, error } = await supabase.auth.signInWithPassword({
        email: d.email,
        password: d.password,
    });

    if(error){
        return new ApiResponse(error.message, null, false, 400);
    }

    return new ApiResponse("Login successful", data, true, 200);
}