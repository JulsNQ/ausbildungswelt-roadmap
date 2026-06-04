import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          // text-base (16px) auf Mobile verhindert das iOS-Auto-Zoom beim Fokus.
          "flex h-10 w-full rounded-xl border border-[hsl(var(--glass-border))] bg-[hsl(0_0%_100%/0.04)] px-3.5 py-2 text-base text-foreground transition sm:text-sm",
          "placeholder:text-muted-foreground",
          "focus-visible:outline-none focus-visible:border-primary/50 focus-visible:ring-2 focus-visible:ring-primary/25",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";
