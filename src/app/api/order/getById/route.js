import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req){
    const userEmail = req.headers.get("x-user-email");
    const {orderId} = await req.json();

    const user = await supabase.from("users").select("*").eq("email", userEmail).single();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 401);
    }

    const order = await supabase.from("order").select("quantity, total, store (id, name), product (id, title, images, price), paid, status").eq("id", orderId).maybeSingle();

    if(order.error){
        return new ApiResponse("Order fetch unsuccessfull", null, false, 500);
    }

    return new ApiResponse("Orders fetched successfully", order.data, true, 200);
}