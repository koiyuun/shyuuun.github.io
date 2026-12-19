import Image from "next/image";
import SoundLink from "./sound-link";
import { siteIdentity } from "@/data/site";
import styles from "./portfolio-motion.module.css";
import introStyles from "./home-intro.module.css";

const navigation = [
  { label: "work", href: "/projects", color: "blue" },
  { label: "writing", href: "/#writing", color: "yellow" },
  { label: "contact", href: "/", color: "teal" },
] as const;

export default function Navbar({ current }: { current: "work" | "writing" }) {
  return (
    <header className="container flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4 [--container-max-w:1200px]">
      {/* Document navigation lets the browser move the shared identity back to the sidebar. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/#about" className="inline-flex items-center gap-2 font-bold">
        <Image src={siteIdentity.avatar} alt="" width={36} height={34} loading="eager" className={`${introStyles.navigationAvatar} fred-avatar`} />
        <span className={introStyles.navigationName}>{siteIdentity.name}</span>
      </a>
      <nav aria-label="Main navigation">
        <ul className="flex flex-wrap gap-2">
          {navigation.map(({ label, href, color }) => (
            <li key={label}>
              <SoundLink
                href={href}
                aria-current={current === label ? "page" : undefined}
                data-c={color}
                className={`action-button page-nav-link ${styles.tile}`}
              >
                {label}
              </SoundLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
