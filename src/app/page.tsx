import Image from "next/image";
import startImage from "@/public/assets/start.jpg";
import Link from "next/link";
export default function Home() {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center">
      <div>
        <Image
          src={startImage.src}
          alt="Logo"
          width={500}
          height={500}
          className="mx-auto"
        />
      </div>
      <Link
        className="mx-5 mb-3 rounded-md py-[11px] w-[327px] max-sm:w-[90%] text-center bg-[#BE7E1E] text-white text-[16px] "
        href="/register"
      >
        Sign Up?
      </Link>
      <button className="font-semibold">
        <Link href="/login" className="hover:underline">
          Already Have an Account?
        </Link>
      </button>
    </div>
  );
}
