import { InputHTMLAttributes } from "react";

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full rounded-sm border border-ink/20 bg-paper px-3 py-2 text-sm font-sans text-ink focus:outline-2 focus:outline-accent-blue ${className}`}
      {...props}
    />
  );
}
