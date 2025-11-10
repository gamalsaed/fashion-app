"use client";
import { useState, type ComponentPropsWithoutRef } from "react";
import { Input } from "@/components/ui/input";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

export default function InputPassword(
  props: ComponentPropsWithoutRef<"input">
) {
  const [state, setState] = useState<boolean>(false);
  return (
    <div className="relative">
      <Input
        {...props}
        type={`${state ? "text" : "password"}`}
        placeholder="Enter Your Password"
      />
      <span
        onClick={() => setState(!state)}
        className="cursor-pointer absolute top-[6px] right-3 opacity-65"
      >
        {!state ? <FaRegEye size={24} /> : <FaRegEyeSlash size={24} />}
      </span>
    </div>
  );
}
