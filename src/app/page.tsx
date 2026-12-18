import { AboutMe } from "@/components/about-me";
import ExperienceSection from "@/components/sections/experience-section";
import ProjectsSection from "@/components/sections/projects";
import TechStack from "@/components/sections/tech-stack";
import Elsewhere from "@/components/sections/elsewhere";
import Footer from "@/components/footer";
import HomeIntro from "@/components/home-intro";
import StickySidebar from "@/components/sticky-sidebar";
import introStyles from "@/components/home-intro.module.css";
import motionStyles from "@/components/portfolio-motion.module.css";
import { otherProjects } from "@/data/projects";
import { featuredEssayDate } from "@/data/writing";
import GitHubHeatMap from "@/components/github-heat-map";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <HomeIntro />
      <main className={`${introStyles.content} mx-auto grid max-w-300 items-start gap-8 px-4 pt-8 pb-16 min-[601px]:px-6 min-[861px]:grid-cols-[290px_minmax(0,1fr)] min-[861px]:gap-14 min-[861px]:pt-12`}>
        <StickySidebar>
          <AboutMe id="about" />
          <div className={motionStyles.introCopy}>
            <ExperienceSection id="experience" />
            <Elsewhere />
          </div>
        </StickySidebar>
        <div className="min-w-0">
          <ProjectsSection id="projects" />
          <TechStack />
          <GitHubHeatMap />
          <section id="writing" className="content-block">
            <h2 className="content-heading">Writing</h2>
            {/* Document navigation lets the browser animate the shared avatar. */}
            <a href="./blogs/use-ai-dont-get-used-by-ai" className="relative block overflow-hidden rounded-(--r-m) bg-card py-4 pr-24 pl-5 hover:bg-hover focus-visible:bg-hover sm:pr-36">
              <div>
                <time dateTime={featuredEssayDate.iso} className="text-[11px] tracking-wider text-muted uppercase">
                  {featuredEssayDate.label}
                </time>
                <h3 className="mt-1 text-[22px] leading-tight font-bold tracking-tight text-balance">Use AI, Don’t Get Used by AI</h3>
                <p className="mt-1 text-muted">What AI can teach us when we keep doing the thinking.</p>
              </div>
              <Image
                src="/robot-peace.png"
                alt=""
                width={1402}
                height={1122}
                className="pointer-events-none absolute -right-1 -bottom-3 h-auto w-26 -scale-x-100 sm:-bottom-4 sm:w-38"
              />
            </a>
          </section>
          <section className="content-block" aria-labelledby="other-projects">
            <h2 id="other-projects" className="content-heading">Other projects</h2>
            <ul>
              {otherProjects.map((project) => (
                <li key={project.id}>
                  <Link
                    href={`/projects#${project.id}`}
                    className="-mx-2 flex flex-wrap items-baseline gap-x-3 rounded-(--r-s) px-2 py-1.5 hover:bg-hover focus-visible:bg-hover"
                  >
                    <span className="font-semibold">{project.name}</span>
                    <span className="min-w-0 text-sm text-muted">
                      {project.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <Footer className="mt-12" />
        </div>
      </main>
    </>
  );
}
