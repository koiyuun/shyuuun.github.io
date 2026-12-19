import type { ReactNode } from "react";
import PageHeader from "@/components/navbar";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageHeader current="writing" />
      {children}
    </>
  );
}
