import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", fullWidth, className = "", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
    const sizing = "px-7 py-3.5 text-[15px]";
    const variants: Record<string, string> = {
      primary:
        "bg-primary text-white shadow-glow hover:bg-primary-600 hover:shadow-[0_10px_44px_rgba(91,61,245,0.35)] active:scale-[0.98]",
      ghost:
        "bg-white text-ink border border-black/10 hover:border-black/20 hover:bg-surface active:scale-[0.98]",
    };

    return (
      <button
        ref={ref}
        className={`${base} ${sizing} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export default Button;
