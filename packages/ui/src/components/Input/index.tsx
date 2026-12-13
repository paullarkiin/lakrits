import { cn } from "@/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentProps } from "react";

export const inputStyles = cva(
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
        outline: [
          "bg-white border-gray-300 focus:border-primary-500 focus:ring-primary-500/20",
          "aria-invalid:border-red-500 aria-invalid:focus:border-red-500 aria-invalid:focus:ring-red-500/20",
        ],
        filled: [
          "border-transparent bg-gray-100 hover:bg-gray-200 focus:bg-white focus:ring-primary-500/20",
          "aria-invalid:bg-red-50 aria-invalid:hover:bg-red-100 aria-invalid:focus:bg-white aria-invalid:focus:ring-red-500/20",
        ],
        flushed: [
          "rounded-none border-x-0 border-t-0 border-b-gray-300 focus:border-b-primary-500 focus:ring-0",
          "aria-invalid:border-b-red-500 aria-invalid:focus:border-b-red-500",
        ],
      },
      size: {
        sm: "px-3 py-1.5 text-base md:text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-4 py-3 text-lg",
      },
    },
    compoundVariants: [
      // Flushed has no side padding; listed here so it overrides size padding
      { variant: "flushed", className: "px-0" },
    ],
    defaultVariants: {
      variant: "outline",
      size: "md",
    },
  }
);

export type InputProps = Omit<ComponentProps<"input">, "size"> &
  VariantProps<typeof inputStyles> & {
    error?: boolean;
  };

export const Input = ({ variant, size, error, className, ...props }: InputProps) => {
  return (
    <input
      data-slot="input"
      className={cn(inputStyles({ variant, size, className }))}
      aria-invalid={error ? "true" : undefined}
      {...props}
    />
  );
};
