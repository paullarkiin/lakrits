import { cn } from "@/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentProps } from "react";

export const selectStyles = cva(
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
    // Custom chevron - hide native arrow
    "appearance-none",
    "bg-no-repeat",
    "bg-[position:right_0.5rem_center]",
    "bg-[size:1.25em_1.25em]",
    // Chevron icon as background (data URI for dark chevron)
    "bg-[image:url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20stroke%3D%22%236b7280%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.5%22%20d%3D%22m6%208%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')]",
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
          "rounded-none border-x-0 border-t-0 bg-transparent border-b-gray-300 focus:border-b-primary-500 focus:ring-0",
          "aria-invalid:border-b-red-500 aria-invalid:focus:border-b-red-500",
        ],
      },
      size: {
        sm: "pl-3 pr-8 py-1.5 text-base md:text-sm",
        md: "pl-4 pr-10 py-2 text-base",
        lg: "pl-4 pr-12 py-3 text-lg",
      },
    },
    compoundVariants: [
      // Flushed has no left padding; right padding is kept for the chevron
      { variant: "flushed", className: "pl-0" },
    ],
    defaultVariants: {
      variant: "outline",
      size: "md",
    },
  },
);

export type SelectProps = Omit<ComponentProps<"select">, "size"> &
  VariantProps<typeof selectStyles> & {
    error?: boolean;
  };

export const Select = ({
  variant,
  size,
  error,
  className,
  ...props
}: SelectProps) => {
  return (
    <select
      data-slot="select"
      className={cn(selectStyles({ variant, size, className }))}
      aria-invalid={error ? "true" : undefined}
      {...props}
    />
  );
};
