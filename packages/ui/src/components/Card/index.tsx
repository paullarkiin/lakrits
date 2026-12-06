import { cn } from "@/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ComponentProps, type ElementType } from "react";

const cardStyles = cva(
  // default styles
  ["rounded-lg", "transition-shadow"],
  {
    variants: {
      variant: {
        elevated: "bg-white shadow-md hover:shadow-lg",
        outlined: "bg-white border border-gray-200",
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

type CardProps<T extends ElementType = "div"> = CardOwnProps<T> &
  Omit<ComponentProps<T>, keyof CardOwnProps<T>>;

export const Card = forwardRef(
  <T extends ElementType = "div">(
    { as, variant, size, className, ...props }: CardProps<T>,
    ref: React.Ref<any>
  ) => {
    const Component = as || "div";

    return (
      <Component
        ref={ref}
        className={cn(cardStyles({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";
