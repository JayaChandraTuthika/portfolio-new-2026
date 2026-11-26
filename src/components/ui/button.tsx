import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center gap-2 rounded-full text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] duration-200 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-fg shadow-[0_8px_24px_-8px_var(--primary),inset_0_1px_0_rgb(255_255_255/0.2)] hover:brightness-110 active:scale-[0.98]",
        gradient:
          "border-beam bg-fg text-bg shadow-[0_10px_30px_-10px_var(--primary)] hover:shadow-[0_14px_40px_-10px_var(--primary)] active:scale-[0.98]",
        outline:
          "border border-border-strong bg-card/60 text-fg backdrop-blur hover:border-primary/50 hover:bg-card active:scale-[0.98]",
        ghost: "text-muted hover:bg-card-2 hover:text-fg",
        link: "rounded-md text-accent-text underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-8 px-3.5 text-xs",
        md: "h-10 px-5",
        lg: "h-12 px-6 text-[0.95rem]",
        icon: "size-9",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
