import type { Metadata } from "next";
import ProjectDetail from "@/components/project-detail";
import { philgo } from "@/data/projects";

export const metadata: Metadata = {
  title: philgo.name,
  description: philgo.description,
};

export default function PhilgoPage() {
  return <ProjectDetail project={philgo} />;
}
