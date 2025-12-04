import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function GET(req){
    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from("users").select("*").eq("email", userEmail).single();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 401);
    }

    const orders = await supabase.from("order").select("id, quantity, total, store (id, name), product (id, title, images, price), paid, status").eq("userId", user.data.id);

    if(orders.error){
        return new ApiResponse("Order fetch unsuccessfull", null, false, 500);
    }

    return new ApiResponse("Orders fetched successfully", orders.data, true, 200);
}