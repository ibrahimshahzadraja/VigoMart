import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function GET(req){
    const userEmail = await req.headers.get("x-user-email");

    const user = await supabase.from("users").select("*").eq("email", userEmail).single();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 401);
    }

    if(user.data.role != "staff"){
        return new ApiResponse("Only staff members get assigned order details", null, false, 400);
    }

    const orders = await supabase.from("order").select("id, total, quantity, paid, status, product (images, title), store (name)").eq("assignedTo", user.data.id);

    if(orders.error){
        return new ApiResponse("Error while fetching order details", null, false, 400);
    }

    return new ApiResponse("Order details fetched successfully", orders.data, true, 200);
}