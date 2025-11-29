import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function GET(req){
    const userEmail = req.headers.get("x-user-email");

    const user = await supabase
        .from("users")
        .select("*")
        .eq("email", userEmail)
        .single();

    if(!user.data || user.error){
        return new ApiResponse("User not found", null, false, 404);
    }

    const wishlistItems = await supabase.from("wishlist").select("product(*)").eq("userId", user.data.id);

    if(wishlistItems.error){
        return new ApiResponse("Failed to fetch wishlist items", null, false, 500);
    }

    return new ApiResponse("Wishlist items fetched successfully", wishlistItems.data, true, 200);
}