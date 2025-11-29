import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function GET(req){
    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from("users").select().eq("email", userEmail).single()

    if(user.error){
        return new ApiResponse("User not found", null, false, 404);
    }

    console.log(user);

    const cartItems = await supabase.from("cart").select("id, quantity, product (id, title, price, images, quantity), store (id, name)").eq("userId", user.data.id);

    if(cartItems.error){
        return new ApiResponse("Failed to fetch cart items", null, false, 500);
    }

    return new ApiResponse("Cart items fetched successfully", cartItems.data, true, 200);

}