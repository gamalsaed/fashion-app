import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InputPassword from "./UI/input-password";
import { handleLogin } from "@/utils/actions";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
export default function RegisterForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-2xl">Sign Up</CardTitle>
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
                </div>
              </Field>
              <Field>
                <div className="flex items-center flex-wrap gap-5">
                  <FieldLabel htmlFor="password">Confirm Password</FieldLabel>
                </div>
                <InputPassword id="cpassword" name="cpassword" required />
              </Field>

              <Field>
                <Button type="submit" className="bg-[#BE7E1E] text-white">
                  Sign Up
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
                  Don&apos;t have an account? <Link href="/login">Login</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
