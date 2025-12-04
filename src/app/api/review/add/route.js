import { supabase } from "@/supabase";
import ApiResponse from "@/helpers/ApiResponse";

export async function POST(req) {
    let {productId, reviewText, stars} = await req.json();

    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from('users').select('id').eq('email', userEmail).single();

    if(user.error){
        return new ApiResponse("User not found", null, false, 401);
    }

    const existingReview = await supabase.from("review").select("*").eq("reviewedBy", user.data.id).eq("reviewedProduct", productId).single();

    if(existingReview.data){
        return new ApiResponse("You have already reviewed this product", null, false, 400);
    }

    if(stars > 5){
        stars = 5;
    }
    if(stars < 0){
        stars = 0;
    }

    const review = await supabase.from("review").insert({reviewedBy: user.data.id, reviewText, reviewedProduct: productId, stars}).select();

    if(review.error){
        return new ApiResponse("Error while reviewing product", null, false, 400);
    }

    const productData = await supabase.from("product").select("stars, reviewCount").eq("id", productId).single();

    const newStars = productData.data.stars + stars;
    const newReviewCount = productData.data.reviewCount + 1;

    const {error} = await supabase.from("product").update({ stars: newStars, reviewCount: newReviewCount }).eq("id", productId);

    if(error){
        return new ApiResponse("Error while reviewing product", null, false, 400);
    }

    return new ApiResponse("Product Reviewed Successfully", null, true, 200);
}