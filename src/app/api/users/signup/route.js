import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req) {
    const { username, email, password } = await req.json();

    const existing = await supabase.from("users").select().eq("email", email).single();

    if (existing.data){
        return new ApiResponse("User already exists", null, false, 400);
    }

    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            emailRedirectTo: `${process.env.FRONTEND_URL}/auth?auth_type=login`,
        },
    });

    if (error){
        return new ApiResponse(error.message, null, false, 400);
    }

    const userInsert = await supabase.from("users").insert([{username, email}]).select().single();

    return new ApiResponse("Signup successful. Please verify your email.", userInsert.data, true, 201);
}