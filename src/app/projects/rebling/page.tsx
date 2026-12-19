import type { Metadata } from "next";
import ProjectDetail from "@/components/project-detail";
import { reBling } from "@/data/projects";

export const metadata: Metadata = {
  title: reBling.name,
  description: reBling.description,
};

export default function ReBlingPage() {
  return <ProjectDetail project={reBling} />;
}
