import { techStack } from "@/data/tech-stack";

export default function TechStack() {
  return (
    <section className="content-block" aria-labelledby="tech-stack">
      <h2 id="tech-stack" className="content-heading">Tech stack</h2>
      <ul className="flex flex-wrap gap-2">
        {techStack.map(({ name, Icon, color }) => (
          <li
            key={name}
            data-c={color}
            className="tech-stack-pill inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold"
          >
            <Icon size={16} className="tech-stack-icon shrink-0" aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}
