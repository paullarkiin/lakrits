import { cn } from "@/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentProps } from "react";

export const buttonStyles = cva(
  //default styles
  [
    "inline-flex",
    "items-center",
    "justify-center",
    "gap-2",
    "whitespace-nowrap",
    // Icons: sized unless the icon sets its own size-* class
    "[&_svg]:pointer-events-none",
    "[&_svg]:shrink-0",
    "[&_svg:not([class*='size-'])]:size-4",
    "rounded-md",
    "font-semibold",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-offset-2",
    "disabled:cursor-not-allowed",
    "disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        solid: "",
        outline: "border-2",
        text: "transition-colors duration-300",
      },
      size: {
        sm: "px-4 py-2 text-sm has-[>svg]:px-3",
        md: "px-4 py-2 text-base has-[>svg]:px-3",
        lg: "px-6 py-3 text-lg has-[>svg]:px-5 [&_svg:not([class*='size-'])]:size-5",
      },
      colorScheme: {
        primary: "text-white focus-visible:ring-primary-500",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: "solid",
        colorScheme: "primary",
        className: "bg-primary-500 hover:bg-primary-600 disabled:hover:bg-primary-500",
      },
      {
        variant: "outline",
        colorScheme: "primary",
        className:
          "text-primary-600 border-primary-500 bg-transparent hover:bg-primary-100 disabled:hover:bg-transparent",
      },
      {
        variant: "text",
        colorScheme: "primary",
        className: "text-primary-600 bg-transparent hover:bg-primary-100 disabled:hover:bg-transparent",
      },
    ],
    defaultVariants: {
      variant: "solid",
      size: "md",
      colorScheme: "primary",
      fullWidth: false,
    },
  }
);

export type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonStyles>;

export const Button = ({
  variant,
  size,
  colorScheme,
  fullWidth,
  className,
  type = "button",
  ...props
}: ButtonProps) => {
  return (
    <button
      data-slot="button"
      type={type}
      className={cn(
        buttonStyles({ variant, size, colorScheme, fullWidth, className }),
      )}
      {...props}
    />
  );
};
