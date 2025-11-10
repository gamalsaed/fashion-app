import { loginBackend } from "@/lib/api/auth.api";
import type { LoginFields } from "@/lib/types/auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
export async function login(LoginFields: LoginFields) {
  const token = await loginBackend(LoginFields);
  cookies().set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 1000 * 60 * 60 * 24 * Number(process.env.JWT_EXPIRY),
    path: "/",
    sameSite: "strict",
  });
  redirect("/dashboard");
}
