import type { ReactNode } from "react";

export default function ReadingPage({
  accent,
  className,
  children,
}: {
  accent: "blue" | "purple" | "yellow" | "indigo";
  className: string;
  children: ReactNode;
}) {
  return (
    <main className={`editorial-reader reading-motif ${className}`} data-c={accent}>
      {children}
    </main>
  );
}
