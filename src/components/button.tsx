import type { ComponentPropsWithRef } from "react";
import styles from "./portfolio-motion.module.css";

type ButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: "primary" | "secondary";
  size?: "default" | "icon";
};

export default function Button({
  className,
  type = "button",
  variant = "primary",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={["action-button", styles.tile, className].filter(Boolean).join(" ")}
      data-variant={variant}
      data-size={size}
    />
  );
}
