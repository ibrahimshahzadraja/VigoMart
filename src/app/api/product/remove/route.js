import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req){
    const { productId } = await req.json();

    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from('users').select('*').eq('email', userEmail).single();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 404);
    }

    await supabase.from('cart').delete().eq('productId', productId);
    await supabase.from('wishlist').delete().eq('productId', productId);
    const { error } = await supabase.from('product').delete().eq('id', productId).eq('createdBy', user.data.id);
    console.log(error);

    if(error){
        return new ApiResponse("Failed to remove product", null, false, 500);
    }

    return new ApiResponse("Product removed successfully", null, true, 200);
}