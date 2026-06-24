import { InputHTMLAttributes } from "react";

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full rounded-md border border-black/15 px-3 py-2 text-sm focus:outline-2 focus:outline-black/40 ${className}`}
      {...props}
    />
  );
}
