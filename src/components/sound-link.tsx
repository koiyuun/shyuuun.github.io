"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useSound } from "./hooks/use-sound";

export default function SoundLink({
  onMouseEnter,
  onClick,
  ...props
}: ComponentProps<typeof Link>) {
  const { play } = useSound();

  return (
    <Link
      {...props}
      onMouseEnter={(event) => {
        play("hover");
        onMouseEnter?.(event);
      }}
      onClick={(event) => {
        play("click");
        onClick?.(event);
      }}
    />
  );
}
