import styles from "./route-loading.module.css";

export function RouteLoading() {
  return (
    <main className={styles.loading} aria-busy="true" aria-label="Loading page / جارٍ تحميل الصفحة">
      <div className={styles.line} aria-hidden="true" />
      <div className={styles.title} aria-hidden="true" />
    </main>
  );
}
