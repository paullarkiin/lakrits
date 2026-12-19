import { cn } from "@/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentProps } from "react";

export const alertStyles = cva(
  // default styles
  [
    "rounded-md",
    "border",
    "p-4",
    // A leading <svg> gets its own column; title and description sit beside it
    "has-[>svg]:grid",
    "has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr]",
    "has-[>svg]:gap-x-3",
    "[&>svg]:size-4",
    "[&>svg]:translate-y-0.5",
    "[&>svg]:text-current",
  ],
  {
    variants: {
      variant: {
        solid: "",
        subtle: "",
      },
      status: {
        info: "",
        success: "",
        warning: "",
        error: "",
      },
    },
    compoundVariants: [
      // Solid variants
      {
        variant: "solid",
        status: "info",
        className: "bg-blue-500 border-blue-600 text-white",
      },
      {
        variant: "solid",
        status: "success",
        className: "bg-green-500 border-green-600 text-white",
      },
      {
        variant: "solid",
        status: "warning",
        className: "bg-orange-500 border-orange-600 text-white",
      },
      {
        variant: "solid",
        status: "error",
        className: "bg-red-500 border-red-600 text-white",
      },
      // Subtle variants
      {
        variant: "subtle",
        status: "info",
        className: "bg-blue-50 border-blue-200 text-blue-900",
      },
      {
        variant: "subtle",
        status: "success",
        className: "bg-green-50 border-green-200 text-green-900",
      },
      {
        variant: "subtle",
        status: "warning",
        className: "bg-orange-50 border-orange-200 text-orange-900",
      },
      {
        variant: "subtle",
        status: "error",
        className: "bg-red-50 border-red-200 text-red-900",
      },
    ],
    defaultVariants: {
      variant: "subtle",
      status: "info",
    },
  }
);

export type AlertProps = ComponentProps<"div"> & VariantProps<typeof alertStyles>;

export const Alert = ({ variant, status, className, ...props }: AlertProps) => {
  return (
    <div
      data-slot="alert"
      className={cn(alertStyles({ variant, status, className }))}
      {...props}
    />
  );
};

export const AlertTitle = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    data-slot="alert-title"
    className={cn(
      "col-start-2 font-semibold leading-tight not-last:mb-1",
      className,
    )}
    {...props}
  />
);

export const AlertDescription = ({
  className,
  ...props
}: ComponentProps<"div">) => (
  <div
    data-slot="alert-description"
    className={cn("col-start-2 text-sm leading-relaxed", className)}
    {...props}
  />
);
