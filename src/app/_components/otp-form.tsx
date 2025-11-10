import { Button } from "@/components/ui/button";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
export function OTPForm({ ...props }: React.ComponentProps<typeof Card>) {
  async function handleSubmit(formData: FormData) {
    "use server";
    const data = Object.fromEntries(formData);
    if ((data.otp as string).length === 4) {
      redirect("/forget-password/reset");
    }
  }

  return (
    <Card {...props} className="flex flex-col items-center justify-center ">
      <CardHeader className="flex flex-col items-center gap-5">
        <CardTitle className="text-2xl">Enter code</CardTitle>
        <CardTitle>A magic code to sign in was sent to</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit}>
          <FieldGroup>
            <Field>
              <InputOTP maxLength={4} id="otp" required name="otp">
                <InputOTPGroup className="gap-2.5 *:data-[slot=input-otp-slot]:rounded-full *:data-[slot=input-otp-slot]:border w-full flex justify-center">
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                </InputOTPGroup>
              </InputOTP>
            </Field>
            <FieldGroup>
              <Button className="bg-[#BE7E1E]">Contiune</Button>
              <FieldDescription className="text-center">
                Didn&apos;t receive the code?{" "}
                <a href="#" className="text-[#1F319D]">
                  Resend code
                </a>
              </FieldDescription>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
