"use client";

import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { useSound } from "./hooks/use-sound";
import Button from "./button";

function ToggleButton({
  onClick,
  ariaLabel,
  accent,
  children,
}: {
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  ariaLabel: string;
  accent: "yellow" | "orange";
  children: React.ReactNode;
}) {
  const { play } = useSound();
  return (
    <Button
      aria-label={ariaLabel}
      className={accent === "yellow" ? "[--accent:var(--yellow)]" : "[--accent:var(--orange)]"}
      variant="secondary"
      size="icon"
      onMouseEnter={() => play("hover")}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}

export function SoundToggleButton() {
  const { muted, setMuted, play } = useSound();

  function toggleSound() {
    play("click");
    setMuted(!muted);
  }

  return (
    <ToggleButton
      onClick={toggleSound}
      ariaLabel={muted ? "Turn sound on" : "Turn sound off"}
      accent="yellow"
    >
      {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
    </ToggleButton>
  );
}

export function ThemeToggleButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const isMounted = useSyncExternalStore(
    () => () => { },
    () => true,
    () => false,
  );

  const { play } = useSound();

  if (!isMounted) {
    return <span aria-hidden="true" className="size-11" />;
  }

  function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
    play("click");
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    const documentWithTransition = document as Document & {
      startViewTransition?: (update: () => void) => unknown;
    };
    const { clientX, clientY } = event;
    const radius = Math.hypot(
      Math.max(clientX, window.innerWidth - clientX),
      Math.max(clientY, window.innerHeight - clientY),
    );

    document.documentElement.style.setProperty("--theme-x", `${clientX}px`);
    document.documentElement.style.setProperty("--theme-y", `${clientY}px`);
    document.documentElement.style.setProperty("--theme-radius", `${radius}px`);

    const isTouchDevice = window.matchMedia(
      "(hover: none) and (pointer: coarse)",
    ).matches;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (documentWithTransition.startViewTransition && !isTouchDevice && !reduceMotion) {
      documentWithTransition.startViewTransition(() => setTheme(nextTheme));
    } else {
      setTheme(nextTheme);
    }
  }

  return (
    <ToggleButton
      onClick={toggleTheme}
      ariaLabel={resolvedTheme === "dark" ? "Use light mode" : "Use dark mode"}
      accent="orange"
    >
      {resolvedTheme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </ToggleButton>
  );
}

