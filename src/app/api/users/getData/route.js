import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function GET(req){
    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from("users").select("*").eq("email", userEmail).single();

    if(user.error){
        return new ApiResponse("User not found", null, false, 401);
    }

    if(user.data.role !== "admin"){
        return new ApiResponse("Forbidden", null, false, 400);
    }

    const today = new Date().toISOString().split("T")[0];
    const users = await supabase.from("users").select("*").gte("created_at", today + "T00:00:00.000Z").lte("created_at", today + "T23:59:59.999Z");

    if(users.error){
        return new ApiResponse("Error while fetching user data", null, false, 500);
    }

    const stores = await supabase.from("store").select("*").gte("created_at", today + "T00:00:00.000Z").lte("created_at", today + "T23:59:59.999Z");

    if(stores.error){
        return new ApiResponse("Error while fetching store data", null, false, 500);
    }

    const orders = await supabase.from("order").select("*").gte("created_at", today + "T00:00:00.000Z").lte("created_at", today + "T23:59:59.999Z");

    if(orders.error){
        return new ApiResponse("Error while fetching store data", null, false, 500);
    }

    const todayRevenue = orders.data.reduce((sum, order) => sum + order.total, 0);

    const daysCount = 7;
    const todayDate = new Date();
    const dates = [];
    const sales = [];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    for (let i = daysCount - 1; i >= 0; i--) {
        const d = new Date(todayDate);
        d.setDate(todayDate.getDate() - i);

        const day = d.getDate();
        const month = months[d.getMonth()];
        dates.push(`${day} ${month}`);

        const dateString = d.toISOString().split("T")[0];

        const { data: orders, error } = await supabase.from("order").select("*").gte("created_at", dateString + "T00:00:00.000Z").lte("created_at", dateString + "T23:59:59.999Z");

        if (error) {
            console.error("Error fetching orders for", dateString, error);
            sales.push(0);
        } else {
            const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
            sales.push(totalRevenue);
        }
    }

    return new ApiResponse("Data fetched successfully", {users: users.data.length, stores: stores.data.length, orders: orders.data.length, revenue: todayRevenue, dates, sales}, true, 200);

}