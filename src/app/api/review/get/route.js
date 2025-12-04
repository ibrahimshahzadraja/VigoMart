import { supabase } from "@/supabase";
import ApiResponse from "@/helpers/ApiResponse";

export async function POST(req) {
    const {productId} = await req.json();
    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from('users').select('id').eq('email', userEmail).single();

    if(user.error){
        return new ApiResponse("User not found", null, false, 401);
    }

    const reviews = await supabase.from("review").select("reviewText, stars, users (username)").eq("reviewedBy", user.data.id).eq("reviewedProduct", productId);

    if(reviews.error){
        return new ApiResponse("Error while fetching reviews", null, false, 400);
    }

    return new ApiResponse("Reviews fetched successfully", reviews.data, true, 200);
}