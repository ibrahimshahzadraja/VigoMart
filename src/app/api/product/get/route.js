import { supabase } from "@/supabase";
import ApiResponse from "@/helpers/ApiResponse";

export async function GET(req) {
    const products = await supabase.from("product").select("*");

    if (products.error) {
        return new ApiResponse("Failed to fetch products", null, false, 500);
    }

    const userEmail = req.headers.get('x-user-email');
    if (userEmail){
        const user = await supabase.from('users').select('id').eq('email', userEmail).single();
        if (!user.error){
            const wishlistItems = await supabase.from('wishlist').select('productId').eq('userId', user.data.id);
            if (!wishlistItems.error) {
                const wishlistProductIds = wishlistItems.data.map(item => item.productId);
                products.data = products.data.map(product => ({
                    ...product,
                    inWishlist: wishlistProductIds.includes(product.id)
                }));
            }
        }
    }

    return new ApiResponse("Products fetched successfully", products.data, true, 200);
}