import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./gecko360.module.css";

export const GECKO_STORE_URL =
  "https://chromewebstore.google.com/detail/gecko360-%E2%80%93-echo360-speed/jnnfelinfdhiehgclnppbodhbhoidjpl";

export function GeckoHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link
          className={styles.brand}
          href="/gecko360"
          aria-label="Gecko360 home"
        >
          <Image
            src="/gecko360/gecko360-icon-512.png"
            alt=""
            width={48}
            height={48}
            priority
          />
          <span>Gecko360</span>
        </Link>
        <nav className={styles.nav} aria-label="Gecko360">
          <Link href="/gecko360#features">Features</Link>
          <Link href="/gecko360#screenshots">Screenshots</Link>
          <Link href="/gecko360#compare">Buy Premium</Link>
          <Link href="/gecko360#faq">FAQ</Link>
          <a className={styles.navCta} href={GECKO_STORE_URL}>
            Add to Chrome <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

export function GeckoFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div>
          <Link className={styles.footerBrand} href="/gecko360">
            <Image
              src="/gecko360/gecko360-icon-512.png"
              alt=""
              width={38}
              height={38}
            />
            <span>Gecko360</span>
          </Link>
          <p>
            Better lesson controls for Echo360, built independently by Rick Ahn.
          </p>
        </div>
        <nav aria-label="Gecko360 legal and support">
          <Link href="/gecko360#support">Support</Link>
          <Link href="/gecko360/privacy">Privacy</Link>
          <Link href="/gecko360/terms">Terms</Link>
        </nav>
      </div>
      <p className={styles.disclaimer}>
        Gecko360 is an independent browser extension. It is not affiliated with,
        endorsed by, sponsored by, or an official product of Echo360, Google,
        the Chrome Web Store, or any school or university. Echo360 and related
        marks belong to their respective owners.
      </p>
      <p className={styles.copyright}>
        © 2026 Rick Ahn. Gecko360 product materials only.
      </p>
    </footer>
  );
}

type LegalPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
};

export function GeckoLegalPage({
  eyebrow,
  title,
  intro,
  children,
}: LegalPageProps) {
  return (
    <main id="gecko-main" className={styles.legalMain}>
      <header className={styles.legalHero}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1>{title}</h1>
        <p className={styles.effective}>
          Effective and last updated: December 16, 2026
        </p>
        <p className={styles.legalIntro}>{intro}</p>
      </header>
      <div className={styles.legalContent}>{children}</div>
    </main>
  );
}

export { styles as geckoStyles };
