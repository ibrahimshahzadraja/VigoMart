import { supabase } from "@/supabase";
import ApiResponse from "@/helpers/ApiResponse";

export async function GET(req) {
    const products = await supabase.from("product").select("*");

    if (products.error) {
        return new ApiResponse("Failed to fetch products", null, false, 500);
    }

    return new ApiResponse("Products fetched successfully", products.data, true, 200);
}