import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const sketchButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border-2 border-dashed border-foreground font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-sketch hover:-translate-y-0.5 hover:shadow-sketch-lg",
        accent:
          "bg-accent text-accent-foreground shadow-sketch hover:-translate-y-0.5 hover:shadow-sketch-lg",
        outline:
          "bg-background text-foreground shadow-sketch-sm hover:bg-secondary",
        ghost:
          "border-transparent shadow-none hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        default: "h-12 px-6 text-base",
        lg: "h-14 px-8 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface SketchButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof sketchButtonVariants> {}

export const SketchButton = React.forwardRef<HTMLButtonElement, SketchButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(sketchButtonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
SketchButton.displayName = "SketchButton";

export { sketchButtonVariants };
