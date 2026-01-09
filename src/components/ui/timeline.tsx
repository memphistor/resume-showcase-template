import * as React from "react";
import { cn } from "@/lib/utils";

interface TimelineItemProps {
  date: string;
  title: string;
  company: string;
  description: string;
  isLast?: boolean;
}

export const TimelineItem = React.forwardRef<
  HTMLDivElement,
  TimelineItemProps & React.HTMLAttributes<HTMLDivElement>
>(({ date, title, company, description, isLast, className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative pl-8 pb-12 group",
      isLast && "pb-0",
      className
    )}
    {...props}
  >
    {/* Line */}
    {!isLast && (
      <div className="absolute left-[11px] top-3 w-[2px] h-full bg-gradient-to-b from-accent to-accent/20" />
    )}
    
    {/* Dot */}
    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
      <div className="w-2 h-2 rounded-full bg-accent" />
    </div>
    
    {/* Content */}
    <div className="space-y-2">
      <span className="text-sm font-medium text-accent">{date}</span>
      <h3 className="text-xl font-bold text-foreground">{title}</h3>
      <p className="text-lg text-muted-foreground font-medium">{company}</p>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  </div>
));
TimelineItem.displayName = "TimelineItem";

interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Timeline = React.forwardRef<HTMLDivElement, TimelineProps>(
  ({ children, className, ...props }, ref) => (
    <div ref={ref} className={cn("relative", className)} {...props}>
      {children}
    </div>
  )
);
Timeline.displayName = "Timeline";
