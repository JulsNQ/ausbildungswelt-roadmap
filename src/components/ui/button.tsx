import * as React from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "default"
  | "secondary"
  | "ghost"
  | "outline"
  | "destructive";
export type ButtonSize = "sm" | "md" | "icon";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  default:
    "bg-gradient-to-b from-primary-glow to-primary text-primary-foreground shadow-glow-sm hover:shadow-glow hover:-translate-y-px active:translate-y-0",
  secondary:
    "bg-secondary/70 text-foreground hairline hover:bg-secondary",
  ghost:
    "bg-transparent text-foreground hover:bg-[hsl(0_0%_100%/0.06)]",
  outline:
    "border border-[hsl(var(--glass-border))] bg-transparent text-foreground hover:bg-[hsl(0_0%_100%/0.04)] hover:border-[hsl(var(--muted-foreground)/0.4)]",
  destructive:
    "bg-destructive text-white hover:bg-destructive/90 shadow-sm",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  icon: "h-10 w-10",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "disabled:pointer-events-none disabled:opacity-50",
          variantClasses[variant],
          sizeClasses[size],
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
