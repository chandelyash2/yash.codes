import { cn } from "@/lib/utils";
import * as React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "glass" | "emerald";
  size?: "default" | "sm" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-full font-mono text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
          {
            "bg-emerald-500 text-emerald-950 hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/20":
              variant === "emerald" || variant === "default",
            "border border-slate-700 bg-transparent text-slate-200 hover:border-emerald-500/50 hover:text-emerald-300":
              variant === "outline",
            "text-slate-400 hover:text-slate-100 hover:bg-white/5":
              variant === "ghost",
            "bg-white/5 border border-white/10 text-slate-100 backdrop-blur-md hover:bg-white/10 hover:border-white/20":
              variant === "glass",
            "h-11 px-6 py-2.5": size === "default",
            "h-9 px-4 text-[11px]": size === "sm",
            "h-13 px-8 text-sm": size === "lg",
            "h-10 w-10 p-0": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

