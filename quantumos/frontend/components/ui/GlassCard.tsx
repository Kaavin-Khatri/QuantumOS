import React from "react";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export function GlassCard({ children, className = "", glowColor, ...props }: GlassCardProps) {
  return (
    <div
      className={`glass-card relative overflow-hidden group ${className}`}
      style={glowColor ? { 
        borderTopColor: glowColor, 
        borderLeftColor: `${glowColor}80`,
        boxShadow: `0 8px 32px 0 rgba(0,0,0,0.3), inset 0 1px 1px ${glowColor}40, 0 0 20px ${glowColor}15` 
      } : undefined}
      {...props}
    >
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
        style={glowColor ? { background: `radial-gradient(circle at top right, ${glowColor}15 0%, transparent 70%)` } : undefined}
      ></div>
      {children}
    </div>
  );
}
