import { cn } from "@adminsys/ui/lib/cn";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

const containerVariants = cva("p-4", {
  variants: {
    center: {
      true: "mx-auto",
    },
    size: {
      sm: "container max-w-screen-sm",
      md: "container max-w-3xl",
      lg: "container max-w-5xl",
      xl: "container max-w-7xl",
      "2xl": "container max-w-screen-2xl",
      full: "w-full p-0",
    },
  },
  defaultVariants: {
    size: "xl",
    center: true,
  },
});

interface ContainerProps extends VariantProps<typeof containerVariants> {
  /**
   * @default true
   */
  center?: boolean | null;
  /**
   * @default "xl"
   */
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "full" | null;
}

function Container({
  className,
  size,
  center,
  ...props
}: ContainerProps & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(containerVariants({ size, center }), className)}
      {...props}
    />
  );
}

export { Container, containerVariants, type ContainerProps };
