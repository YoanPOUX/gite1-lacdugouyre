import { type ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`border border-walnut/15 bg-paper p-6 ${className}`}>
      {children}
    </div>
  );
}
