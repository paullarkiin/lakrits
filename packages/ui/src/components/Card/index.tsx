import { cn } from "@/utils";
import { cva, type VariantProps } from "class-variance-authority";
import {
  type ComponentProps,
  type ComponentPropsWithRef,
  type ElementType,
} from "react";

export const cardStyles = cva(
  // default styles
  ["rounded-lg", "transition-shadow"],
  {
    variants: {
      variant: {
        elevated: "bg-white shadow-md hover:shadow-lg",
        outline: "bg-white border border-gray-200",
        filled: "bg-gray-50 border border-transparent",
      },
      size: {
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
      },
    },
    defaultVariants: {
      variant: "elevated",
      size: "md",
    },
  }
);

type CardOwnProps<T extends ElementType = "div"> = {
  as?: T;
} & VariantProps<typeof cardStyles>;

export type CardProps<T extends ElementType = "div"> = CardOwnProps<T> &
  Omit<ComponentPropsWithRef<T>, keyof CardOwnProps<T>>;

export const Card = <T extends ElementType = "div">({
  as,
  variant,
  size,
  className,
  ...props
}: CardProps<T>) => {
  const Component: ElementType = as || "div";

  return (
    <Component
      data-slot="card"
      className={cn(cardStyles({ variant, size, className }))}
      {...props}
    />
  );
};

export const CardHeader = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    data-slot="card-header"
    className={cn(
      "grid auto-rows-min items-start gap-1.5 has-data-[slot=card-action]:grid-cols-[1fr_auto]",
      className,
    )}
    {...props}
  />
);

export const CardTitle = ({ className, ...props }: ComponentProps<"h3">) => (
  <h3
    data-slot="card-title"
    className={cn("text-lg font-semibold leading-tight text-gray-900", className)}
    {...props}
  />
);

export const CardDescription = ({
  className,
  ...props
}: ComponentProps<"p">) => (
  <p
    data-slot="card-description"
    className={cn("text-sm text-gray-500", className)}
    {...props}
  />
);

export const CardAction = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    data-slot="card-action"
    className={cn(
      "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
      className,
    )}
    {...props}
  />
);

export const CardContent = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    data-slot="card-content"
    className={cn("not-first:mt-4", className)}
    {...props}
  />
);

export const CardFooter = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    data-slot="card-footer"
    className={cn("flex items-center gap-2 not-first:mt-6", className)}
    {...props}
  />
);
