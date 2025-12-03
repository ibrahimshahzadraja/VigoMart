import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function GET(req){
    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from("users").select("*").eq("email", userEmail).single();

    if(user.error){
        return new ApiResponse("User not found", null, false, 401);
    }

    if(user.data.role !== "admin"){
        return new ApiResponse("Forbidden", null, false, 400);
    }

    const users = await supabase.from("users").select("*").eq("role", "staff");

    if(users.error){
        return new ApiResponse("Error while getting users", null, false, 400);
    }

    return new ApiResponse("Users fetched successfully", users.data, true, 200);
}