"use client";

import Image from "next/image";
import { useEffect } from "react";
import { siteIdentity } from "@/data/site";
import styles from "./home-intro.module.css";

function skipIntro() {
  delete document.documentElement.dataset.homeIntro;
}

export default function HomeIntro() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.homeIntro !== "show") return;

    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let transition: ViewTransition | undefined;
    let entranceTimer: number | undefined;

    function clearEntrance() {
      window.clearTimeout(entranceTimer);
      delete root.dataset.homeEntrance;
    }

    function skip() {
      transition?.skipTransition();
      skipIntro();
      clearEntrance();
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Tab" || event.key === "Escape") skip();
    }

    const timer = window.setTimeout(() => {
      if (root.dataset.homeIntro !== "show") return;
      if (!document.startViewTransition || !preference.matches) {
        skip();
        return;
      }

      root.dataset.homeIntro = "depart";
      transition = document.startViewTransition(() => {
        if (root.dataset.homeIntro === "depart") {
          root.dataset.homeIntro = "arrive";
        }
      });
      void transition.finished.then(() => {
        if (root.dataset.homeIntro !== "arrive") return;
        skipIntro();
        root.dataset.homeEntrance = "";
        // The last card finishes after its 250ms delay and 420ms animation.
        entranceTimer = window.setTimeout(clearEntrance, 700);
      }, skip);
    }, 900);

    preference.addEventListener("change", skip);
    window.addEventListener("pagehide", skip);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      preference.removeEventListener("change", skip);
      window.removeEventListener("pagehide", skip);
      window.removeEventListener("keydown", handleKeyDown);
      if (transition) skip();
    };
  }, []);

  return (
    <div className={`${styles.overlay} fixed inset-0 z-50 place-content-center justify-items-center gap-4 bg-background px-6 text-center`}>
      <Image
        src={siteIdentity.avatar}
        width={330}
        height={309}
        loading="eager"
        alt=""
        className={`${styles.sourceAvatar} fred-avatar h-auto w-36 -rotate-6 sm:w-44`}
      />
      <p className={`${styles.sourceName} text-4xl leading-[1.08] font-[780] tracking-tight sm:text-5xl`}>
        {siteIdentity.name}
      </p>
    </div>
  );
}
