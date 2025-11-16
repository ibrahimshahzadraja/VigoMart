import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req) {
    const {storeId} = await req.json();

    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from("users").select().eq("email", userEmail).single();
    const store = await supabase.from('store').select('*').eq('id', storeId).single();

    if(store.error){
        return new ApiResponse(store.error.message, null, false, 500);
    }

    if(user.error){
        return new ApiResponse(user.error.message, null, false, 500);
    }
    
    if(store.data.createdBy != user.data.id){
        return new ApiResponse("You don't own this store", null, false, 400);
    }


    return new ApiResponse("Store details fetched successfully", store.data, true, 200);
}