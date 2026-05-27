import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        // base layout
        "flex h-9 w-full min-w-0 rounded-md border border-input bg-background px-3 py-1 text-sm",

        // text visibility fix (IMPORTANT)
        "text-foreground placeholder:text-muted-foreground",

        // focus states (shadcn standard)
        "transition-colors outline-none",
        "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30",

        // disabled states
        "disabled:cursor-not-allowed disabled:opacity-50",

        // invalid states
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20",

        // dark mode safety
        "dark:bg-input/30 dark:aria-invalid:ring-destructive/40",

        className
      )}
      {...props}
    />
  );
}

export { Input };