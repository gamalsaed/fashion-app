import { cn } from "@/lib/utils";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import InputPassword from "@/app/_components/UI/input-password";
export default function ResetPassword() {
  async function handleSubmit(formData: FormData) {
    "use server";
    const data = Object.fromEntries(formData);
    console.log(data);
  }

  return (
    <div
      className={cn("flex flex-col gap-6 h-screen items-center justify-center")}
    >
      <Card className="w-[600px] mx-auto max-sm:w-full">
        <CardHeader>
          <CardTitle className="text-center text-2xl">Reset password</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <InputPassword id="password" name="password" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="cpassword">Confirm Password</FieldLabel>
                <InputPassword id="cpassword" name="cpassword" required />
              </Field>

              <Field>
                <Button type="submit" className="bg-[#BE7E1E] text-white">
                  Contiune
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
