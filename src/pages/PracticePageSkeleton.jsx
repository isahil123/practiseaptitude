import styles from "./PracticePage.module.css";
import cx from "clsx"; // or just template strings

const sk = (...w) => ({ className: styles.skeleton, style: { width: w[0] } });

export default function PracticePageSkeleton({ variant = "picker" }) {
  if (variant === "picker")
    return (
      <div className={styles.picker}>
        <div
          {...sk("200px")}
          className={`${styles.skeleton} ${styles.skTitle}`}
          style={{ margin: "0 auto 12px", width: 200 }}
        />
        <div
          {...sk("240px")}
          className={`${styles.skeleton} ${styles.skText}`}
          style={{ margin: "0 auto 2rem", width: 240 }}
        />
        <div className={styles.catGrid}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`${styles.skeleton} ${styles.skCard}`} />
          ))}
        </div>
      </div>
    );

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <div style={{ display: "flex", gap: 10 }}>
          <div
            className={`${styles.skeleton} ${styles.skText}`}
            style={{ width: 100 }}
          />
          <div
            className={`${styles.skeleton} ${styles.skBadge}`}
            style={{ width: 72 }}
          />
        </div>
        <div className={`${styles.skeleton} ${styles.skTimer}`} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div
          className={`${styles.skeleton} ${styles.skText}`}
          style={{ width: "100%" }}
        />
        <div
          className={`${styles.skeleton} ${styles.skText}`}
          style={{ width: "80%" }}
        />
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`${styles.skeleton} ${styles.skOption}`} />
        ))}
      </div>
    </div>
  );
}
