import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req){
    const userEmail = req.headers.get("x-user-email");
    const { product_id } = await req.json();

    const user = await supabase.from("users").select().eq("email", userEmail).single()

    if(user.error){
        return new ApiResponse("User not found", null, false, 404);
    }

    const existingCartItem = await supabase.from("cart").select().eq("userId", user.data.id).eq("productId", product_id).single();

    if(existingCartItem.error){
        return new ApiResponse("Cart item not found", null, false, 404);
    }

    const { error } = await supabase.from("cart").delete().eq("id", existingCartItem.data.id);

    if(error){
        return new ApiResponse("Failed to remove item from cart", null, false, 500);
    }

    return new ApiResponse("Item removed from cart successfully", null, true, 200);
}