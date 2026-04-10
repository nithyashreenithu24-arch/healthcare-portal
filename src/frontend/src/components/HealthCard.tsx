import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "elevated" | "outlined";
  onClick?: () => void;
}

export function Card({
  children,
  className,
  variant = "default",
  onClick,
}: CardProps) {
  const base = "rounded-lg overflow-hidden transition-smooth";
  const variants = {
    default: "bg-card border border-border",
    elevated: "bg-card shadow-md border border-border/50",
    outlined: "bg-transparent border border-border",
  };

  return (
    <div
      className={cn(
        base,
        variants[variant],
        onClick && "cursor-pointer hover:shadow-md hover:-translate-y-0.5",
        className,
      )}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") onClick();
            }
          : undefined
      }
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return <div className={cn("p-5 pb-0", className)}>{children}</div>;
}

export function CardContent({ children, className }: CardHeaderProps) {
  return <div className={cn("p-5", className)}>{children}</div>;
}

export function CardFooter({ children, className }: CardHeaderProps) {
  return (
    <div className={cn("px-5 pb-5 flex items-center gap-3", className)}>
      {children}
    </div>
  );
}

interface CardImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: "video" | "square" | "portrait";
}

export function CardImage({
  src,
  alt,
  className,
  aspectRatio = "video",
}: CardImageProps) {
  const aspectClasses = {
    video: "aspect-video",
    square: "aspect-square",
    portrait: "aspect-[3/4]",
  };
  return (
    <div
      className={cn("overflow-hidden", aspectClasses[aspectRatio], className)}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-smooth hover:scale-105"
      />
    </div>
  );
}
