const jobs = [
  { name: "Independent", date: "2022 - Present", role: "Indie Developer, Founder @Hoppura" },
  { name: "Withcenter Inc.", date: "2025 - 2026", role: "Junior Software Developer" },
  { name: "Adventus", date: "2023", role: "IT Intern" },
] as const;

export default function ExperienceSection({ id }: { id?: string }) {
  return (
    <section id={id} className="mt-7">
      <h2 className="content-heading">Worked at</h2>
      <ul className="space-y-2">
        {jobs.map(({ name, date, role }) => (
          <li key={name}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-2">
              <h3 className="font-semibold">{name}</h3>
              <span className="text-xs text-muted tabular-nums">{date}</span>
            </div>
            <p className="text-sm text-muted">{role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
