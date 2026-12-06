import { cn } from "@/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ComponentProps } from "react";

const alertStyles = cva(
  // default styles
  ["rounded-md", "border", "p-4"],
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

type AlertProps = ComponentProps<"div"> &
  VariantProps<typeof alertStyles> & {
    status?: "info" | "success" | "warning" | "error";
  };

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ variant, status, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="alert"
        className={cn(alertStyles({ variant, status, className }))}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Alert.displayName = "Alert";
