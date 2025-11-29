import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req) {
    const {productId} = await req.json();

    const userEmail = req.headers.get('x-user-email');

    const user = await supabase.from('users').select('id').eq('email', userEmail).single();

    if (user.error) {
        return new ApiResponse("Signup to add items to wishlist", null, false, 404);
    }

    const wishlistItem = await supabase.from('wishlist').select('*').eq('userId', user.data.id).eq('productId', productId).single();

    if (wishlistItem.data){
        const { error } = await supabase.from('wishlist').delete().eq('id', wishlistItem.data.id);

        if (error) {
            return new ApiResponse("Failed to remove from wishlist", null, false, 500);
        }

        return new ApiResponse("Product removed from wishlist", null, true, 200);
    }
    const { error } = await supabase.from('wishlist').insert({
        userId: user.data.id,
        productId: productId
    });
    if (error) {
        return new ApiResponse("Failed to add to wishlist", null, false, 500);
    }

    return new ApiResponse("Product added to wishlist", null, true, 200);
}