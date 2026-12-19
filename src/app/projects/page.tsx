"use client";

import { useState } from "react";
import Card from "@/components/card";
import Footer from "@/components/footer";
import PageHeader from "@/components/navbar";
import ProjectModal from "@/components/project-modal";
import ProjectCard from "@/components/project-card";
import { hoppura, iExplore, philgo, powerWise, reBling } from "@/data/projects";

export default function ProjectsPage() {
  const [selected, setSelected] = useState<typeof iExplore | null>(null);

  return (
    <div className="[--container-max-w:1200px]">
      <PageHeader current="work" />
      <main className="pb-16">
        <div className="container content-block">
          <h1 className="editorial-title mb-4">Projects</h1>
          <p className="mb-4">
            Projects I&apos;ve worked on throughout my developer journey
          </p>

          <div className="grid gap-3.5 sm:grid-cols-4">
            <div id={hoppura.id} className="min-w-0 scroll-mt-6 sm:col-span-3">
              <ProjectCard project={hoppura} heading="h2" />
            </div>
            <div id={philgo.id} className="min-w-0 scroll-mt-6">
              <ProjectCard project={philgo} heading="h2" />
            </div>
            <div id={iExplore.id} className="min-w-0 scroll-mt-6 sm:col-span-2">
              <Card
                projectId={iExplore.id}
                accent="orange"
                src={iExplore.screenshots[0]}
                alt=""
                onOpen={() => setSelected(iExplore)}
              >
                <h2 id={`${iExplore.id}-title`} className="text-[30px] leading-none font-extrabold tracking-tight">{iExplore.name}</h2>
                <p className="mt-1">{iExplore.description}</p>
              </Card>
            </div>
            <div id={reBling.id} className="min-w-0 scroll-mt-6 sm:col-span-2">
              <ProjectCard project={reBling} heading="h2" />
            </div>
          </div>

          <section className="mt-10" aria-labelledby="miscellaneous-heading">
            <h2 id="miscellaneous-heading" className="content-heading">Miscellaneous</h2>
            <div id={powerWise.id} className="max-w-sm scroll-mt-6">
              <Card projectId={powerWise.id} onOpen={() => setSelected(powerWise)}>
                <h3 id={`${powerWise.id}-title`} className="text-[22px] leading-tight font-bold tracking-tight">{powerWise.name}</h3>
                <p className="mt-1">{powerWise.description}</p>
              </Card>
            </div>
          </section>
        </div>

        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      </main>
      <Footer />
    </div>
  );
}
