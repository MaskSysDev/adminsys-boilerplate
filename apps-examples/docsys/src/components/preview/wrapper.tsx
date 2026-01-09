import { cn } from "@adminsys/ui/lib/cn";
import type { HTMLAttributes } from "react";

export function Wrapper(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={cn(
        "prose-no-margin rounded-lg border border-primary/10 bg-radial-[at_bottom] from-blue-500/20 bg-origin-border p-4 dark:bg-black/20",
        props.className
      )}
    >
      {props.children}
    </div>
  );
}
