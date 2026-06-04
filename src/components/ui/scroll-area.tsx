import * as React from "react";
import { cn } from "@/lib/utils";

export type ScrollAreaProps = React.HTMLAttributes<HTMLDivElement>;

/**
 * Dezenter, scrollbarer Container. Nutzt eigene Scrollbar-Utility-Klassen
 * (siehe globals.css: .scrollbar-thin) und Token-Farben.
 */
export const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          // overscroll-contain verhindert, dass am Listenende der Hintergrund scrollt.
          "relative overflow-y-auto overflow-x-hidden overscroll-contain [-webkit-overflow-scrolling:touch]",
          "[scrollbar-width:thin] [scrollbar-color:hsl(var(--border))_transparent]",
          "[&::-webkit-scrollbar]:w-2",
          "[&::-webkit-scrollbar-track]:bg-transparent",
          "[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border",
          "[&::-webkit-scrollbar-thumb:hover]:bg-muted-foreground/40",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);
ScrollArea.displayName = "ScrollArea";
