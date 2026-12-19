import Card from "../card";
import ProjectCard from "../project-card";
import { hoppura, philgo, reBling } from "@/data/projects";
import styles from "../portfolio-motion.module.css";



export default function ProjectsSection({ id }: { id?: string }) {
  return (
    <section id={id}>
      <h2 className={`${styles.introCopy} content-heading`}>Selected projects</h2>
      <div className={`${styles.entrance} grid gap-3.5 sm:grid-cols-2`}>
        <ProjectCard project={hoppura} heading="h3" featured />
        <ProjectCard project={reBling} heading="h3" />
        <ProjectCard project={philgo} heading="h3" />
      </div>
    </section>
  );
}
