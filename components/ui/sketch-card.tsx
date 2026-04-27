import * as React from "react";
import { cn } from "@/lib/utils";

interface SketchCardProps extends React.HTMLAttributes<HTMLDivElement> {
  rotate?: "left" | "right" | "none";
}

export const SketchCard = React.forwardRef<HTMLDivElement, SketchCardProps>(
  ({ className, rotate = "none", ...props }, ref) => {
    const rotationClass =
      rotate === "left"
        ? "-rotate-1"
        : rotate === "right"
        ? "rotate-1"
        : "";

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-lg border-2 border-dashed border-foreground bg-card p-6 text-card-foreground shadow-sketch transition-transform hover:-translate-y-0.5 hover:shadow-sketch-lg",
          rotationClass,
          className
        )}
        {...props}
      />
    );
  }
);
SketchCard.displayName = "SketchCard";

export const SketchCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col gap-1.5 pb-4", className)} {...props} />
));
SketchCardHeader.displayName = "SketchCardHeader";

export const SketchCardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("font-handwritten text-2xl leading-tight", className)}
    {...props}
  />
));
SketchCardTitle.displayName = "SketchCardTitle";

export const SketchCardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
SketchCardContent.displayName = "SketchCardContent";
