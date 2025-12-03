import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req){
    const {status, orderId} = await req.json();

    const userEmail = req.headers.get("x-user-email");
    const user = await supabase.from("users").select("*").eq("email", userEmail).single();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 401);
    }

    const order = await supabase.from("order").select("*").eq("id", orderId).single();

    if(order.error){
        return new ApiResponse("Order not found", null, false, 500);
    }

    if(user.data.role != "staff" && order.data.assignedTo != user.id){
        return new ApiResponse("You cannot update order status", null, false, 400);
    }

    let updatedOrder;
    if(status === "delivered"){
        updatedOrder = await supabase.from("order").update({status, paid: true}).eq("id", order.data.id);
    } else{
        updatedOrder = await supabase.from("order").update({status}).eq("id", order.data.id);
    }

    if(updatedOrder.error){
        return new ApiResponse("Failed to update order status", null, false, 500);
    }

    return new ApiResponse("Order status updated successfully", updatedOrder.data, true, 200);
}