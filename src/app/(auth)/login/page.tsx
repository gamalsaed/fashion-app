import LoginForm from "@/app/_components/login-Form";

export default function Page() {
  return (
    <div className="h-screen flex items-center">
      <div className="w-[400px] mx-auto max-sm:w-full">
        <LoginForm />
      </div>
    </div>
  );
}
