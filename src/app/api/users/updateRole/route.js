import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req) {
    const {role, email} = await req.json();
    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from("users").select("*").eq("email", userEmail).single();

    if(user.error){
        return new ApiResponse("User not found", null, false, 401);
    }

    if(user.data.role !== "admin"){
        return new ApiResponse("Forbidden", null, false, 400);
    }

    const updateduser = await supabase.from("users").update({role}).eq("email", email).select();

    if(updateduser.error){
        return new ApiResponse("Error while updating user role", null, false, 400);
    }

    return new ApiResponse("User role updated successfully", null, true, 200);
}