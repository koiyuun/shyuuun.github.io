import { EMAIL, GITHUB_PROFILE } from "@/constants";

type Profile = {
  label: string;
  detail: string;
  href?: string;
};

const PROFILES: readonly Profile[] = [
  { label: "X", detail: "@kokutaro21", href: "https://x.com/kokutaro21" },
  {
    label: "Threads",
    detail: "@koiyuun",
    href: "https://www.threads.com/@koiyuun",
  },
  { label: "GitHub", detail: "koiyuun", href: GITHUB_PROFILE },
  { label: "Email", detail: EMAIL, href: `mailto:${EMAIL}` },
  { label: "Discord", detail: "koiyuun_" },
];

export default function Elsewhere() {
  return (
    <section className="mt-7" aria-labelledby="elsewhere-heading">
      <h2
        id="elsewhere-heading"
        className="content-heading"
      >
        Elsewhere
      </h2>
      <ul>
        {PROFILES.map(({ label, detail, href }) => {
          const row = (
            <>
              <span className="font-semibold">{label}</span>
              <span className="min-w-0 text-right wrap-anywhere text-muted">
                {detail}
              </span>
            </>
          );
          const rowClass =
            "flex items-baseline justify-between gap-2 rounded-(--r-s) py-1.5 text-foreground";

          return (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  className={`${rowClass} no-underline hover:bg-hover focus-visible:bg-hover`}
                >
                  {row}
                </a>
              ) : (
                <div className={rowClass}>{row}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
