import { cn } from "@/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ComponentProps } from "react";

const inputStyles = cva(
  // default styles
  [
    "w-full",
    "rounded-md",
    "border",
    "transition-colors",
    "focus:outline-none",
    "focus:ring-2",
    "disabled:cursor-not-allowed",
    "disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        outline: "bg-white",
        filled: "border-transparent",
        flushed: "rounded-none border-x-0 border-t-0 px-0",
      },
      size: {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-4 py-3 text-lg",
      },
      error: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      // Outline variant
      {
        variant: "outline",
        error: false,
        className:
          "border-gray-300 focus:border-primary-500 focus:ring-primary-500/20",
      },
      {
        variant: "outline",
        error: true,
        className:
          "border-red-500 focus:border-red-500 focus:ring-red-500/20",
      },
      // Filled variant
      {
        variant: "filled",
        error: false,
        className:
          "bg-gray-100 hover:bg-gray-200 focus:bg-white focus:ring-primary-500/20",
      },
      {
        variant: "filled",
        error: true,
        className:
          "bg-red-50 hover:bg-red-100 focus:bg-white focus:ring-red-500/20",
      },
      // Flushed variant
      {
        variant: "flushed",
        error: false,
        className:
          "border-b-gray-300 focus:border-b-primary-500 focus:ring-0",
      },
      {
        variant: "flushed",
        error: true,
        className:
          "border-b-red-500 focus:border-b-red-500 focus:ring-0",
      },
    ],
    defaultVariants: {
      variant: "outline",
      size: "md",
      error: false,
    },
  }
);

type InputProps = Omit<ComponentProps<"input">, "size"> &
  VariantProps<typeof inputStyles> & {
    error?: boolean;
  };

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ variant, size, error, className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(inputStyles({ variant, size, error, className }))}
        aria-invalid={error ? "true" : undefined}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
