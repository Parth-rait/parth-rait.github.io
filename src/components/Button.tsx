import type { ReactNode } from "react";
import styles from "./Button.module.css";

export function Button({
  href = "#",
  small,
  ghost,
  external,
  download,
  children,
}: {
  href?: string;
  small?: boolean;
  ghost?: boolean;
  external?: boolean;
  download?: boolean;
  children: ReactNode;
}) {
  const cls = [styles.button, small && styles.small, ghost && styles.ghost].filter(Boolean).join(" ");
  return (
    <a className={cls} href={href} download={download || undefined} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}
