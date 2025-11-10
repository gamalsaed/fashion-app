import { cn } from "@/lib/utils";
import { login } from "@/app/(auth)/_actions/auth.action";
import { LoginFields } from "@/lib/types/auth";
import { Button } from "@/components/ui/button";
import { FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InputPassword from "./UI/input-password";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { redirect } from "next/navigation";
export default function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  async function handleLogin(formData: FormData) {
    "use server";
    const data = Object.fromEntries(formData.entries());
    const email = data.email as string;
    const password = data.password as string;
    console.log(email, ":", password);
    if (email && password) {
       await login({ email, password });

    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-2xl">Sign In</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={handleLogin}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center flex-wrap gap-5">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <div>
                  <InputPassword id="password" name="password" required />
                  <Link
                    href="/forget-password"
                    className="inline-block text-sm underline-offset-4 w-full hover:underline text-right mt-5"
                  >
                    Forgot your password?
                  </Link>
                </div>
              </Field>
              <Field>
                <Button type="submit" className="bg-[#BE7E1E] text-white">
                  Login
                </Button>
                <div className="flex flex-row justify-center items-center my-5">
                  <hr className="flex-1" />
                  <span className="mx-3">Or</span>
                  <hr className="flex-1" />
                </div>
                <Button variant="outline" type="button">
                  <span>
                    <FaFacebook className="size-8" />
                  </span>
                  <span>Continue with Facebook</span>
                </Button>
                <Button variant="outline" type="button">
                  <span>
                    <FcGoogle />
                  </span>
                  <span>Continue with Google</span>
                </Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account?{" "}
                  <Link href="/register">Sign up</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
