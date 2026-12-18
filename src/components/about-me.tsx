import FredAvatar from "./fred-avatar";
import { siteIdentity } from "@/data/site";
import styles from "./home-intro.module.css";
import motionStyles from "./portfolio-motion.module.css";

export function AboutMe({ id }: { id?: string }) {
  return (
    <div id={id} className="scroll-mt-8 min-[861px]:scroll-mt-12">
      <div className={`${styles.destinationAvatar} w-fit`}>
        <FredAvatar />
      </div>
      <h1 className={`${styles.destinationName} mt-4 w-fit text-[38px] leading-[1.08] font-[780] tracking-tight`}>{siteIdentity.name}</h1>
      <p className={`${motionStyles.introCopy} ${motionStyles.introActions} mt-3 text-[20px] leading-[1.55] tracking-tight text-muted`}>
        I&apos;m a full stack developer based in Manila.{" "}
        <span className="inline-block max-w-full">
          I{" "}
          <a href="#projects" data-c="blue" className={`intro-chip ${motionStyles.tile}`}>
            build web and mobile apps
          </a>
        </span>{" "}
        and sometimes{" "}
        <a href="#writing" data-c="yellow" className={`intro-chip ${motionStyles.tile}`}>
          write
        </a>{" "}
        about what I learn along the way.
      </p>
    </div>
  );
}
