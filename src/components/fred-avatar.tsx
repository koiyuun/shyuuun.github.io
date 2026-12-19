"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useSyncExternalStore } from "react";
import { siteIdentity } from "@/data/site";
import styles from "./portfolio-motion.module.css";

const motionQuery = "(prefers-reduced-motion: no-preference)";

function subscribeToMotionPreference(onChange: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function canUseMotion() {
  return window.matchMedia(motionQuery).matches;
}

export default function FredAvatar() {
  const canDrag = useSyncExternalStore(subscribeToMotionPreference, canUseMotion, () => false);
  const tilt = useMotionValue(-6);
  const rotate = useSpring(tilt, { stiffness: 260, damping: 22 });

  return (
    <motion.div
      className={`${styles.sticker} w-32 select-none`}
      style={canDrag ? { rotate } : undefined}
      drag={canDrag}
      dragSnapToOrigin
      dragTransition={{ bounceStiffness: 300, bounceDamping: 25 }}
      whileDrag={{ scale: 1.08 }}
      onDrag={(_, { velocity }) => tilt.set(Math.max(-22, Math.min(22, velocity.x / 45)))}
      onDragEnd={() => tilt.set(-6)}
    >
      <Image src={siteIdentity.avatar} width={330} height={309} alt="Illustrated avatar of Fred" draggable={false} loading="eager" className="fred-avatar pointer-events-none h-auto w-full" />
    </motion.div>
  );
}
