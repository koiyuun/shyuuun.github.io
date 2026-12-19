import type { FeaturedProject } from "@/data/projects";
import Card from "./card";

export default function ProjectCard({
  project,
  heading: Heading,
  featured,
}: {
  project: FeaturedProject;
  heading: "h1" | "h2" | "h3";
  featured?: boolean;
}) {
  const hero = Heading === "h1";

  return (
    <Card
      href={hero ? undefined : project.path}
      {...(hero ? { src: undefined, alt: undefined } : { src: project.cover, alt: "" })}
      accent={project.accent}
      featured={featured}
      hero={hero}
      projectId={project.id}
    >
      <Heading
        id={`${project.id}-title`}
        className={hero ? "editorial-title" : "text-[30px] leading-none font-extrabold tracking-tight"}
      >
        {project.name}
      </Heading>
      <p className={hero ? "mt-2 text-lg" : "mt-1"}>{project.description}</p>
    </Card>
  );
}
