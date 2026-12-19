import type { ReactNode } from "react";

export default function StickySidebar({ children }: { children: ReactNode }) {
  return (
    <aside className="relative z-10 min-w-0 min-[861px]:sticky min-[861px]:top-12">
      {children}
    </aside>
  );
}
