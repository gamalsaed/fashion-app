import RegisterForm from "@/app/_components/registerForm";

export default function Page() {
  return (
    <div className="h-screen flex items-center">
      <div className="w-[400px] mx-auto max-sm:w-full">
        <RegisterForm />
      </div>
    </div>
  );
}
