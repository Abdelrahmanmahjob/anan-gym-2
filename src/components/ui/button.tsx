import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "dark";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  icon?: ReactNode;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "button--primary",
  secondary: "button--secondary",
  ghost: "button--ghost",
  dark: "button--dark",
};

export function Button({ variant = "primary", icon, className, type = "button", children, ...props }: ButtonProps) {
  const classes = ["c2-button", variantClasses[variant], className].filter(Boolean).join(" ");

  return (
    <button className={classes} type={type} {...props}>
      {icon && <span className="c2-button__icon" aria-hidden="true">{icon}</span>}
      <span className="c2-button__label">{children}</span>
    </button>
  );
}
