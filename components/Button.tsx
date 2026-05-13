import Link from "next/link";
import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-blue-400/80 bg-blue-500 text-white shadow-[0_12px_34px_rgba(59,130,246,0.18)] hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-400 active:translate-y-0 active:bg-blue-600 focus-visible:ring-blue-300",
  secondary:
    "border-slate-700/80 bg-white/[0.035] text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:-translate-y-0.5 hover:border-slate-500 hover:bg-white/[0.07] active:translate-y-0 active:bg-white/[0.04] focus-visible:ring-slate-300",
  ghost:
    "border-transparent bg-transparent text-slate-300 hover:bg-white/[0.05] hover:text-white active:bg-white/[0.035] focus-visible:ring-slate-300"
};

const base =
  "inline-flex h-11 items-center justify-center rounded-md border px-5 text-sm font-medium transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:translate-y-0 disabled:opacity-50";

type CommonProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
};

type LinkButtonProps = CommonProps & {
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  target?: string;
  rel?: string;
  "aria-label"?: string;
  "aria-current"?: "page" | "step" | "location" | "date" | "time" | true | false;
};

type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { children, className = "", variant = "primary" } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <Link
        aria-current={props["aria-current"]}
        aria-label={props["aria-label"]}
        className={classes}
        href={props.href}
        onClick={props.onClick}
        rel={props.rel}
        target={props.target}
      >
        {children}
      </Link>
    );
  }

  const buttonProps = props as NativeButtonProps;

  return (
    <button
      className={classes}
      disabled={buttonProps.disabled}
      form={buttonProps.form}
      name={buttonProps.name}
      onClick={buttonProps.onClick}
      type={buttonProps.type}
      value={buttonProps.value}
    >
      {children}
    </button>
  );
}
