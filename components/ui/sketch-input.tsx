import * as React from "react";
import { cn } from "@/lib/utils";

export const SketchInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "text", ...props }, ref) => {
  return (
    <input
      type={type}
      ref={ref}
      className={cn(
        "flex h-12 w-full rounded-md border-2 border-dashed border-foreground bg-input/40 px-4 py-2 text-base shadow-sketch-sm transition-shadow",
        "placeholder:text-muted-foreground placeholder:italic",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
});
SketchInput.displayName = "SketchInput";
