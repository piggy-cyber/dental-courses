"use client";

import Link from "next/link";
import { useEffect } from "react";
import { geckoStyles as styles } from "@/components/gecko360/GeckoShell";

export default function Gecko360Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error("Gecko360 route error", error);
  }, [error]);

  return (
    <main id="gecko-main" className={styles.errorMain} data-gecko360-error="true">
      <section className={styles.errorCard} aria-labelledby="gecko-error-heading">
        <p className={styles.eyebrow}>Gecko360 needs a moment</p>
        <h1 id="gecko-error-heading">That page did not load.</h1>
        <p>
          Try again, or return to Gecko360. If this keeps happening, the support details are on
          the Gecko360 home page.
        </p>
        <div className={styles.errorActions}>
          <button type="button" className={styles.primaryCta} onClick={() => unstable_retry()}>
            Try again
          </button>
          <Link className={styles.secondaryCta} href="/gecko360">
            Gecko360 home
          </Link>
          <Link className={styles.secondaryCta} href="/gecko360#support">
            Get support
          </Link>
        </div>
      </section>
    </main>
  );
}
