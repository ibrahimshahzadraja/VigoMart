import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function middleware(req) {
  const res = NextResponse.next();

  const supabase = createServerClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_API_KEY,
    {
      cookies: {
        get(name) {
          return req.cookies.get(name)?.value;
        },
        set(name, value, options) {
          res.cookies.set(name, value, options);
        },
        remove(name, options) {
          res.cookies.delete(name);
        },
      },
    }
  );

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if ((error || !user) && !req.nextUrl.pathname.startsWith("/api")){
    return NextResponse.redirect(new URL("/auth?auth_type=login", req.url));
  }

  res.headers.set("x-user-email", user?.email);

  return res;
}

export const config = {
    matcher: [
      "/api/users/getUser",
      "/api/users/getStaff",
      "/api/users/updateRole",
      "/api/users/getData",
      "/api/product/add",
      "/api/product/get",
      "/api/product/getById",
      "/api/product/getSimilar",
      "/api/product/remove",
      "/api/store/create",
      "/api/store/getById",
      "/api/store/getStores",
      "/api/store/getUnverifiedStores",
      "/api/store/verify",
      "/api/cart/add",
      "/api/cart/get",
      "/api/cart/remove",
      "/api/wishlist/toggle",
      "/api/wishlist/get",
      "/api/order/place",
      "/api/order/myOrders",
      "/api/order/getById",
      "/api/order/updateStatus",
      "/api/order/getAssignedOrders",
      "/api/order/getPendingOrders",
      "/api/order/assignOrder",
      "/api/order/bargainOrder",
      "/api/review/add",
      "/api/review/get",
      "/api/offer/make",
      "/api/offer/get",
      "/api/offer/accept",
      "/api/offer/reject",
      "/api/offer/getOffers",
      "/store/create",
    ]
};