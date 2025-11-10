import { OTPForm } from "@/app/_components/otp-form";
export default function page() {
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="w-[400px]">
        <OTPForm />
      </div>
    </div>
  );
}
