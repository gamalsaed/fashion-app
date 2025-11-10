import { cn } from "@/lib/utils";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
export default function ForgetPasswordForm() {
  async function handleSubmit(formData: FormData) {
    "use server";
    const data = Object.fromEntries(formData);
    console.log(data);
    if (data.email) {
      redirect("/forget-password/passkey");
    }
  }

  return (
    <div
      className={cn("flex flex-col gap-6 h-screen items-center justify-center")}
    >
      <Card className="w-[600px] mx-auto max-sm:w-full">
        <CardHeader>
          <CardTitle className="text-center text-2xl">
            Forget Password
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit}>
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
                <Button type="submit" className="bg-[#BE7E1E] text-white">
                  Send
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
