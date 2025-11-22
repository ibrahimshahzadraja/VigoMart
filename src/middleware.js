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

  if (error || !user) {
    return NextResponse.redirect(new URL("/auth?auth_type=login", req.url));
  }

  res.headers.set("x-user-email", user.email);

  return res;
}

export const config = {
    matcher: [
      "/api/product/add",
      "/api/store/create",
      "/api/store/getById",
      "/api/users/getUser",
      "/api/cart/add",
      "/api/cart/get",
      "/store/create",
    ]
};