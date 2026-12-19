import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { FeaturedProject } from "@/data/projects";
import Footer from "./footer";
import PageHeader from "./navbar";
import ProjectCard from "./project-card";
import ReadingPage from "./reading-page";
import SoundLink from "./sound-link";

export default function ProjectDetail({ project }: { project: FeaturedProject }) {
  return (
    <>
      <PageHeader current="work" />
      <ReadingPage accent={project.accent} className="project-reading pt-8 pb-16 sm:pt-12">
        <ProjectCard project={project} heading="h1" />

        <Image
          src={project.cover}
          alt={`${project.name} preview`}
          width={1280}
          height={720}
          loading="eager"
          data-project-cover={project.id}
          className="mt-8 h-auto w-full rounded-(--r-m) sm:mt-12"
        />

        <div className="mt-10 grid gap-8 text-lg text-(--read) sm:mt-11 sm:gap-10">
          <section>
            <h2 className="project-detail-heading">About</h2>
            <p>
              {project.overview}
              {project.overviewHighlight && (
                <>
                  {" "}
                  <strong className="text-foreground">{project.overviewHighlight}</strong>.
                </>
              )}
            </p>
          </section>
          {project.features && (
            <section>
              <h2 className="project-detail-heading">What it does</h2>
              <ul className="list-disc space-y-3 pl-6 marker:text-(--accent)">
                {project.features.map(({ name, description }) => (
                  <li key={name}>
                    <strong className="text-foreground">{name}:</strong> {description}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {project.contributions && (
            <section>
              <h2 className="project-detail-heading">What I did</h2>
              <ul className="list-disc space-y-3 pl-6 marker:text-(--accent)">
                {project.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </section>
          )}
          <section>
            <h2 className="project-detail-heading">Links</h2>
            <ul className="list-disc space-y-2 pl-6 marker:text-(--accent)">
              {project.links.map(({ href, label }) => (
                <li key={href}>
                  <SoundLink
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="motif-link motif-link-underlined text-foreground"
                  >
                    {label}
                  </SoundLink>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-12 flex justify-end sm:mt-16">
          <SoundLink href="/projects" className="motif-link inline-flex items-center gap-2 text-muted">
            All projects
            <ArrowRight size={16} aria-hidden="true" />
          </SoundLink>
        </div>
      </ReadingPage>
      <Footer className="editorial-reader pb-10" />
    </>
  );
}
