import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req){
    const userEmail = await req.headers.get("x-user-email");
    const {userId, orderId} = await req.json();

    const user = await supabase.from("users").select("*").eq("email", userEmail).single();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 401);
    }

    if(user.data.role != "admin"){
        return new ApiResponse("Forbidden", null, false, 401);
    }

    const order = await supabase.from("order").select("*").eq("assignedTo", userId);

    if(order.error){
        return new ApiResponse("Order not found", null, false, 400);
    }

    for (let index = 0; index < order.data.length; index++) {
        const element = order.data[index];
        if(element.status !== "delivered"){
            return new ApiResponse("Order already assigned", null, false, 400);
        }
    }

    const assignOrder = await supabase.from("order").update({"assignedTo": userId, status: "placed"}).eq("id", orderId).select();

    if(assignOrder.error){
        return new ApiResponse("Error while assigning order", null, false, 500);
    }

    return new ApiResponse("Order assigned successfully", null, true, 400);
}