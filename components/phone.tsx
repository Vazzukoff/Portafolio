import type { ReactNode } from "react";
import styles from "./phone.module.css";

export function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`${styles.phone} ${className ?? ""}`}>
      <div className={styles.case}>
        <div className={styles.screen}>{children}</div>
      </div>
    </div>
  );
}
