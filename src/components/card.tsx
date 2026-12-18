"use client";

import Image from "next/image";
import { useSound } from "./hooks/use-sound";
import styles from "./portfolio-motion.module.css";

type CardProps = {
  href?: string;
  target?: "_blank";
  onOpen?: () => void;
  accent?: "blue" | "indigo" | "orange" | "purple";
  featured?: boolean;
  hero?: boolean;
  projectId?: string;
  children?: React.ReactNode;
} & ({ src: string; alt: string } | { src?: never; alt?: never });

export default function Card({ src, alt, href, target, onOpen, accent, featured, hero, projectId, children }: CardProps) {
  const { play } = useSound();
  const Surface = hero ? "header" : "article";
  const cardBody = (
    <Surface
      onMouseEnter={hero ? undefined : () => play("hover")}
      onClick={hero ? undefined : () => play("click")}
      className={`${hero ? "p-6 sm:p-8" : `${styles.tile} px-5 pt-5`} relative flex h-full min-w-0 flex-col overflow-hidden rounded-(--r-m) ${accent ? "project-tile" : "bg-card text-foreground"}`}
      data-c={accent}
      data-project-card={projectId}
    >
      {children && <div className={hero ? undefined : "mb-4"}>{children}</div>}
      {src && <Image
        src={src}
        alt={alt}
        width={1280}
        height={720}
        loading={featured ? "eager" : undefined}
        data-project-cover={projectId}
        className={`${styles.image} mt-auto w-full rounded-t-(--r-s) object-cover object-top ${featured ? "h-52.5 sm:h-63.75" : "h-45"}`}
      />}
      {onOpen && (
        <button
          type="button"
          aria-labelledby={`${projectId}-title`}
          className="absolute inset-0 cursor-pointer rounded-(--r-m) -outline-offset-4!"
          onClick={onOpen}
        />
      )}
    </Surface>
  );

  if (href) {
    return (
      // Document navigation enables the shared card transition.
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noreferrer" : undefined}
        aria-labelledby={projectId ? `${projectId}-title` : undefined}
        className={`block h-full min-w-0 rounded-(--r-m) ${featured ? "sm:col-span-2" : ""}`}
      >
        {cardBody}
      </a>
    );
  }

  return cardBody;
}
