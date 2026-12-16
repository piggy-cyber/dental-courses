import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StructuredData } from "@/components/StructuredData";
import { geckoStyles as styles } from "@/components/gecko360/GeckoShell";

const description =
  "Gecko360 adds speed, seek, Focus View, transcripts, captions, shortcuts, and themes to supported Echo360 lesson players.";

export const metadata: Metadata = {
  title: { absolute: "Gecko360 — Better controls for Echo360 lessons" },
  description,
  alternates: { canonical: "https://fourthcanal.com/gecko360" },
  openGraph: {
    type: "website",
    siteName: "Gecko360",
    url: "https://fourthcanal.com/gecko360",
    title: "Gecko360 — Better controls for Echo360 lessons",
    description,
    images: [
      {
        url: "https://fourthcanal.com/gecko360/playback-controls.png",
        width: 1280,
        height: 800,
        alt: "Gecko360 caption settings and lesson preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gecko360 — Better controls for Echo360 lessons",
    description,
    images: ["https://fourthcanal.com/gecko360/playback-controls.png"],
  },
};

const features = [
  {
    icon: "1×",
    title: "Speed without menu digging",
    copy: "Adjust lesson playback directly from the fixed control bar. Basic speed controls stay free.",
    access: "Free",
  },
  {
    icon: "CC",
    title: "Captions you can actually read",
    copy: "Tune size, contrast, and position while previewing the result before the next lecture.",
    access: "Premium",
  },
  {
    icon: "◉",
    title: "Focus View",
    copy: "Choose a video source, fullscreen, and available Echo360 captions from the Gekko. Focus View stays free.",
    access: "Free",
  },
  {
    icon: "TXT",
    title: "TXT and VTT downloads",
    copy: "Save available lesson captions as clean text or timed WebVTT. Both transcript formats stay free.",
    access: "Free",
  },
  {
    icon: "10s",
    title: "Seek without scrubbing",
    copy: "Jump backward or forward by 10 seconds or one minute without losing the thread of the lesson.",
    access: "Free",
  },
  {
    icon: "⌘",
    title: "Keyboard shortcuts",
    copy: "Keep common playback actions within reach without chasing tiny controls across the player.",
    access: "Premium",
  },
  {
    icon: "✓",
    title: "Off until you enable it",
    copy: "Gecko360 shows a clear in-product disclosure first. You can enable or disable all Echo360 lesson access in Settings.",
    access: "Your choice",
  },
] as const;

const softwareApplication = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Gecko360",
  url: "https://fourthcanal.com/gecko360",
  applicationCategory: "BrowserApplication",
  applicationSubCategory: "Chrome extension",
  operatingSystem: "ChromeOS, macOS, Windows, Linux",
  softwareVersion: "2.0.2",
  description,
  image: "https://fourthcanal.com/gecko360/gecko360-icon-512.png",
  author: {
    "@type": "Person",
    name: "Rick Ahn",
  },
  offers: [
    {
      "@type": "Offer",
      name: "Gecko360 Free",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/PreOrder",
    },
    {
      "@type": "Offer",
      name: "Gecko360 Premium — annual",
      price: "3.99",
      priceCurrency: "USD",
      availability: "https://schema.org/PreOrder",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "3.99",
        priceCurrency: "USD",
        billingDuration: "P1Y",
      },
    },
  ],
  featureList: [
    "Basic playback speed controls",
    "Readable captions",
    "Focus view",
    "TXT and VTT caption downloads",
    "10-second and one-minute seek controls",
    "Keyboard shortcuts",
    "Gecko360 interface themes",
  ],
  softwareRequirements: "Google Chrome 127 or later and access to a supported Echo360 lesson",
};

export default function Gecko360Page() {
  return (
    <>
      <StructuredData data={softwareApplication} />
      <main id="gecko-main">
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Chrome extension for Echo360 lessons</p>
            <h1>
              Stick better controls to <span>lecture time.</span>
            </h1>
            <p className={styles.heroLead}>
              Gecko360 keeps speed, captions, Focus, transcripts, shortcuts, and visual
              themes close to the lesson player—without redesigning your Courses, Library,
              or section pages.
            </p>
            <div className={styles.heroActions}>
              <span className={styles.primaryCta} aria-label="Coming soon to the Chrome Web Store">
                Coming soon to the Chrome Web Store
              </span>
              <Link className={styles.secondaryCta} href="#compare">
                Compare plans
              </Link>
            </div>
            <p className={styles.availability}>
              <strong>Free forever:</strong> speed, 10-second and one-minute seek, Focus View,
              TXT/VTT downloads, stable audio, and the Default Gekko. No Gecko360 website
              account is required. Start the seven-day Premium trial with an email
              confirmation—no card needed.
            </p>
          </div>
          <div className={styles.heroVisual} aria-label="Gecko360 cartoon lecturer mascot">
            <Image
              className={styles.mascot}
              src="/gecko360/gecko360-lecturer-mascot.png"
              alt="A friendly green gecko lecturer holding a small playback remote"
              width={512}
              height={512}
              priority
            />
            <span className={styles.heroTag}>Lesson tools that stay out of your course pages</span>
          </div>
        </section>

        <section className={styles.trustStrip} aria-label="Gecko360 product boundaries">
          <div>
            <span><strong>Off</strong> until you enable it</span>
            <span><strong>No</strong> lecture data sent to the developer</span>
            <span><strong>No</strong> course-page redesign</span>
          </div>
        </section>

        <section className={styles.section} id="features">
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>One small bar, seven useful jobs</p>
            <h2>More control. Less hunting.</h2>
            <p>
              Gecko360 concentrates the study tools around the supported Echo360 lesson
              player. Native Courses, Library, and section pages remain untouched.
            </p>
          </div>
          <div className={styles.featureGrid}>
            {features.map((feature) => (
              <article className={styles.featureCard} key={feature.title}>
                <span className={styles.featureIcon} aria-hidden="true">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
                <span className={styles.pill}>{feature.access}</span>
              </article>
            ))}
          </div>
          <div
            className={styles.playerDemo}
            data-gecko-control-demo="true"
            aria-label="Illustration of the fixed Gecko360 lesson control bar"
          >
            <div className={styles.playerTop}>
              <span>GECKO360 LESSON CONTROLS</span>
              <span>Fixed beside the player</span>
            </div>
            <div className={styles.progressTrack}><span /></div>
            <div className={styles.controlStack} aria-hidden="true">
              <div className={`${styles.controlRow} ${styles.controlRowPrimary}`} data-control-row="primary">
                <span data-control="back-60">↶60</span>
                <span data-control="back-10">↶10</span>
                <span data-control="play">▶</span>
                <span data-control="forward-10">↷10</span>
                <span data-control="forward-60">↷60</span>
              </div>
              <div className={`${styles.controlRow} ${styles.controlRowSecondary}`} data-control-row="secondary">
                <span data-control="slower">−</span>
                <span data-control="speed">1×</span>
                <span data-control="faster">+</span>
                <span data-control="captions">CC</span>
                <span data-control="caption-smaller">A−</span>
                <span data-control="caption-larger">A+</span>
                <span className={styles.downloadControl} data-control="downloads">↓<small>Popup</small></span>
                <span data-control="settings">⚙</span>
              </div>
            </div>
            <p className={styles.playerHint}>The download button opens the popup for user-requested TXT and VTT transcript exports.</p>
          </div>
        </section>

        <section className={styles.sectionAlt} aria-labelledby="screens-title">
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>A quick look</p>
            <h2 id="screens-title">Built for the lesson, not the whole site.</h2>
            <p>Adjust Gecko360 in one clear Settings area, then use the compact controls while a lesson is open.</p>
          </div>
          <div className={styles.screenGrid}>
            <figure className={styles.screenCard}>
              <div className={styles.screenCrop}>
                <Image
                  src="/gecko360/settings-and-controls.png"
                  alt="Gecko360 fixed lesson-player control bar preview"
                  width={1280}
                  height={800}
                  loading="eager"
                  unoptimized
                />
              </div>
              <figcaption><strong>Fixed lesson controls</strong>Speed and playback actions stay easy to reach.</figcaption>
            </figure>
            <figure className={styles.screenCard}>
              <div className={styles.screenImage}>
                <Image
                  src="/gecko360/premium-captions.png"
                  alt="Gecko360 caption settings with a large live preview"
                  width={1280}
                  height={800}
                  loading="eager"
                  unoptimized
                />
              </div>
              <figcaption><strong>Caption preview</strong>See readability changes before returning to the lesson.</figcaption>
            </figure>
          </div>
        </section>

        <section className={styles.section} id="compare">
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Simple annual access</p>
            <h2>Useful free. Delightful Premium.</h2>
            <p>Start with the essentials. Confirm your email to try every Premium feature for seven days without entering a card.</p>
          </div>
          <div className={styles.compareGrid}>
            <article className={styles.priceCard}>
              <p className={styles.priceLabel}>Gecko360 Free</p>
              <h3>The basics stay yours</h3>
              <p className={styles.price}>$0</p>
              <ul className={styles.featureList}>
                <li>Basic lesson speed controls</li>
                <li>10-second and one-minute seek</li>
                <li>Focus View with source, fullscreen, and caption choices</li>
                <li>TXT and VTT caption downloads</li>
                <li>Stable audio and the Default Gekko</li>
                <li>No Gecko360 account required</li>
              </ul>
            </article>
            <article className={`${styles.priceCard} ${styles.priceCardPremium}`}>
              <p className={styles.priceLabel}>Gecko360 Premium</p>
              <h3>Every study control</h3>
              <p className={styles.price}>$3.99 <small>/ year</small></p>
              <ul className={styles.featureList}>
                <li>Readable, adjustable captions</li>
                <li>Play and pause from Gekko</li>
                <li>Keyboard shortcuts</li>
                <li>Every theme plus Gekko size, opacity, and position</li>
              </ul>
              <p className={styles.trialNote}>
                Confirm your email to start the seven-day no-card trial. The trial ends
                automatically; a paid annual subscription starts only if you choose to upgrade.
              </p>
            </article>
          </div>
          <p className={styles.finePrint}>
            First paid charge refundable when requested within seven calendar days.
            Renewal charges are non-refundable except where legally required. See the{" "}
            <Link href="/gecko360/terms">Gecko360 Terms</Link>.
          </p>
        </section>

        <section className={styles.sectionAlt} id="faq">
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Straight answers</p>
            <h2>Frequently asked questions</h2>
          </div>
          <div className={styles.faqGrid}>
            <details>
              <summary>Will Gecko360 change my Echo360 Courses or Library pages?</summary>
              <p>No. This release leaves Courses, Library, and section pages native and untouched. Gecko360 activates its study tools on supported lesson-player pages.</p>
            </details>
            <details>
              <summary>Does Gecko360 download lecture video or audio?</summary>
              <p>No. Gecko360 exports only the TXT or VTT transcript you request. It does not discover, reconstruct, unlock, or download lecture video or audio.</p>
            </details>
            <details>
              <summary>Do I need a Gecko360 website account?</summary>
              <p>No. The extension works in Chrome and uses your existing authorized Echo360 session. Starting a Premium trial requires an email confirmation through ExtensionPay; no credit card is required. ExtensionPay and Stripe handle optional trial, purchase, and access recovery.</p>
            </details>
            <details>
              <summary>What happens after the seven-day trial?</summary>
              <p>The no-card trial ends automatically. Basic speed controls, TXT/VTT downloads, and the Default theme remain free. You can choose the $3.99/year plan to restore Premium features.</p>
            </details>
            <details>
              <summary>Does Gecko360 track my lectures?</summary>
              <p>No product analytics are built into the extension, and Gecko360 does not send your Echo360 activity, transcripts, or school credentials to the developer or billing providers.</p>
            </details>
            <details>
              <summary>When does Gecko360 start running on Echo360?</summary>
              <p>Only after you review the in-product disclosure and choose Enable on Echo360. You can disable it later in Settings, which removes Gecko360 from open lesson pages while keeping your saved preferences.</p>
            </details>
            <details>
              <summary>Is Gecko360 made by Echo360 or my school?</summary>
              <p>No. Gecko360 is an independent product by Rick Ahn and is not affiliated with, endorsed by, or sponsored by Echo360, Google, the Chrome Web Store, or any school.</p>
            </details>
          </div>
        </section>

        <section className={styles.section} id="support">
          <div className={styles.supportCard}>
            <div>
              <p className={styles.eyebrow}>Human support</p>
              <h2>Tell the developer what got stuck.</h2>
              <p>
                Email Rick directly for bugs, accessibility needs, billing access,
                refund requests, or privacy questions. Gecko360 never attaches lesson
                details or diagnostics automatically.
              </p>
            </div>
            <div className={styles.supportLinks}>
              <a href="mailto:rick@fourthcanal.com?subject=Gecko360%20support">Email Gecko360 support</a>
              <Link href="/gecko360/privacy">Read the privacy policy</Link>
              <Link href="/gecko360/terms">Read the terms</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
