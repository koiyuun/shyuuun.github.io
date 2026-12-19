import type { Metadata } from "next";
import ProjectDetail from "@/components/project-detail";
import { hoppura } from "@/data/projects";

export const metadata: Metadata = {
  title: hoppura.name,
  description: hoppura.description,
};

export default function HoppuraPage() {
  return <ProjectDetail project={hoppura} />;
}
