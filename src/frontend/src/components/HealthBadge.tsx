import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?:
    | "default"
    | "primary"
    | "success"
    | "warning"
    | "destructive"
    | "outline";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  const base =
    "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold";
  const variants = {
    default: "bg-muted text-muted-foreground",
    primary: "bg-primary/10 text-primary",
    success: "bg-accent/15 text-accent",
    warning: "bg-yellow-100 text-yellow-800",
    destructive: "bg-destructive/10 text-destructive",
    outline: "border border-border text-foreground",
  };

  return (
    <span className={cn(base, variants[variant], className)}>{children}</span>
  );
}
