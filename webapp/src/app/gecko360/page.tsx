import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StructuredData } from "@/components/StructuredData";
import {
  GECKO_STORE_URL,
  geckoStyles as styles,
} from "@/components/gecko360/GeckoShell";

const description =
  "Make Echo360 lectures easier to follow with free speed controls, seeking, Focus View, and transcript downloads. Add Gecko360 to Chrome, with optional Premium for $3.99 USD per year.";
const screenshotRoot = "/gecko360/release-2.0.2";
const shareImage = `https://fourthcanal.com${screenshotRoot}/playback.webp`;

export const metadata: Metadata = {
  title: { absolute: "Gecko360 — Better controls for Echo360 lessons" },
  description,
  alternates: { canonical: "https://fourthcanal.com/gecko360" },
  openGraph: {
    type: "website",
    siteName: "Gecko360",
    url: "https://fourthcanal.com/gecko360",
    title: "Gecko360 — Your lecture. Your pace.",
    description,
    images: [
      {
        url: shareImage,
        width: 1280,
        height: 800,
        alt: "Current Gecko360 floating Gekko and playback settings",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gecko360 — Your lecture. Your pace.",
    description,
    images: [shareImage],
  },
};

const features = [
  {
    icon: "1.5×",
    title: "Set your pace.",
    copy: "Adjust speed from the floating Gekko. Set a starting speed and your preferred increments in Settings.",
  },
  {
    icon: "↶ 10",
    title: "Catch that again.",
    copy: "Jump back or ahead by 10 seconds or a minute. Revisit the explanation without searching the timeline.",
  },
  {
    icon: "TXT",
    title: "Take the words with you.",
    copy: "Save an available transcript as plain text or timed WebVTT for your own study workflow.",
  },
] as const;

const screenshots = [
  {
    file: "focus",
    tag: "Free",
    title: "Put the right view in focus.",
    copy: "Choose the current feed, Video 1, or Video 2 when available. Open fullscreen and use native Echo360 captions from the same Focus controls.",
    alt: "Gecko360 Focus View settings with Video 1 selected, fullscreen and native caption options, and the floating Gekko over a sample lesson",
  },
  {
    file: "transcripts",
    tag: "Free",
    title: "A transcript, in your format.",
    copy: "Choose TXT for readable text or VTT for timestamps. Downloads use the captions available in your authorized lesson; Gecko360 does not create missing transcripts.",
    alt: "Gecko360 popup with free TXT and VTT transcript download options and the Plans and Help area",
  },
  {
    file: "captions",
    tag: "Premium",
    title: "Make captions comfortable.",
    copy: "Adjust the font, text size, background opacity, and position. Preview custom Gecko360 captions and keep them readable in fullscreen, too.",
    alt: "Gecko360 custom caption settings showing text size, opacity, placement, font, and a sample caption preview",
  },
  {
    file: "themes-shortcuts",
    tag: "Free + Premium",
    title: "Make the Gekko yours.",
    copy: "The Default theme is free. Premium adds more themes, custom colors, Gekko size and opacity, saved per-lesson position, and configurable keyboard shortcuts.",
    alt: "Gecko360 theme options including the free Default theme, appearance controls, and configurable keyboard shortcuts",
  },
] as const;

const freeFeatures = [
  "Playback speed, starting speed, and increments",
  "10-second and one-minute seek controls",
  "Focus View, video source choices, and fullscreen",
  "Native Echo360 captions when available",
  "Available TXT and VTT transcript downloads",
  "Default theme and pitch-preserving audio",
] as const;
const premiumFeatures = [
  "Everything in Free",
  "Custom captions and fullscreen caption styling",
  "Play and pause from the Gekko",
  "Configurable keyboard shortcuts",
  "Additional themes and custom colors",
  "Gekko size, opacity, and per-lesson position",
] as const;
const faqs = [
  {
    question: "What do I need to use Gecko360?",
    answer:
      "Google Chrome 127 or later and access to a supported Echo360 lesson. Install Gecko360 from the Chrome Web Store, open the extension, and choose Enable on Echo360. Your school’s existing sign-in and access rules still apply.",
  },
  {
    question: "How do I buy Premium or start the trial?",
    answer:
      "Open Gecko360 from Chrome’s extensions menu, choose Plans & Help, and select Buy Premium or the trial option. The seven-day trial requires email confirmation and no card. Checkout and access recovery happen through ExtensionPay; you do not need a Gecko360 website account.",
  },
  {
    question: "What happens after the seven-day trial?",
    answer:
      "The trial ends automatically with no charge. Speed, seeking, Focus View, native captions when available, TXT/VTT downloads, and the Default theme remain free. Premium is optional at $3.99 USD per year and renews annually unless canceled.",
  },
  {
    question: "Does Gecko360 download lecture video or audio?",
    answer:
      "No. Gecko360 exports only the TXT or VTT transcript you request. It does not discover, reconstruct, unlock, or download lecture video or audio. Transcript availability depends on the lesson.",
  },
  {
    question: "Will it change my Courses or Library pages?",
    answer:
      "No. Gecko360 works on supported Echo360 lesson players. Courses, Library, and section pages stay as they are. Tools remain off until you enable them, and you can disable lesson access later in Settings.",
  },
  {
    question: "Does Gecko360 track my lectures?",
    answer:
      "The extension has no product analytics or ads. It does not send your Echo360 activity, transcripts, or school credentials to the developer or billing providers. Optional trial, purchase, and access recovery use ExtensionPay and Stripe as described in the Privacy Policy.",
  },
  {
    question: "How do I restore access or manage my subscription?",
    answer:
      "Open Gecko360’s Plans & Help or Account area to restore access with your purchase email or manage your subscription through ExtensionPay. Canceling stops future renewals. Contact the developer if you cannot recover access.",
  },
] as const;

const softwareApplication = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Gecko360",
  url: "https://fourthcanal.com/gecko360",
  installUrl: GECKO_STORE_URL,
  applicationCategory: "BrowserApplication",
  applicationSubCategory: "Chrome extension",
  operatingSystem: "ChromeOS, macOS, Windows, Linux",
  softwareVersion: "2.0.2",
  description,
  image: shareImage,
  author: { "@type": "Person", name: "Rick Ahn" },
  offers: [
    {
      "@type": "Offer",
      name: "Gecko360 Free",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: GECKO_STORE_URL,
    },
    {
      "@type": "Offer",
      name: "Gecko360 Premium — annual",
      price: "3.99",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: "https://fourthcanal.com/gecko360#compare",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "3.99",
        priceCurrency: "USD",
        billingDuration: "P1Y",
      },
    },
  ],
  featureList: [
    "Playback speed and seeking",
    "Free Focus View",
    "Available TXT and VTT transcript downloads",
    "Custom captions",
    "Keyboard shortcuts",
    "Interface themes",
  ],
  softwareRequirements:
    "Google Chrome 127 or later and access to a supported Echo360 lesson",
};

export default function Gecko360Page() {
  return (
    <>
      <StructuredData data={softwareApplication} />
      <main id="gecko-main">
        <section className={styles.hero} aria-labelledby="gecko-title">
          <div className={styles.heroCopy}>
            <p className={styles.releaseBadge}>
              <span aria-hidden="true" /> Available on the Chrome Web Store
            </p>
            <p className={styles.eyebrow}>Gecko360 for Echo360</p>
            <h1 id="gecko-title">
              Your lecture.
              <br />
              <span>Your pace.</span>
            </h1>
            <p className={styles.heroLead}>
              A little Gekko. A better way to study.
            </p>
            <p className={styles.heroDescription}>
              Speed up, jump back, focus on the right video, and save available
              transcripts—all from compact controls beside your Echo360 lesson.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryCta} href={GECKO_STORE_URL}>
                Add to Chrome <span aria-hidden="true">↗</span>
              </a>
              <a className={styles.secondaryCta} href="#compare">
                Buy Premium <span aria-hidden="true">→</span>
              </a>
            </div>
            <p className={styles.availability}>
              Free essentials. Optional Premium at{" "}
              <strong>$3.99 USD / year.</strong>
            </p>
          </div>
          <figure className={styles.heroVisual}>
            <a
              href={`${screenshotRoot}/playback.webp`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View the current Gecko360 playback screenshot at full size (opens in a new tab)"
            >
              <Image
                src={`${screenshotRoot}/playback.webp`}
                alt="Current Gecko360 playback settings and the compact floating Gekko with speed, seeking, Focus, captions, transcripts, and settings controls"
                width={1280}
                height={800}
                sizes="(max-width: 900px) 100vw, 58vw"
                loading="eager"
                fetchPriority="high"
                unoptimized
              />
            </a>
            <figcaption>
              <span>MEET THE GEKKO</span> Your lesson controls, right where you
              need them. <span aria-hidden="true">↗</span>
            </figcaption>
          </figure>
        </section>

        <div
          className={styles.trustStrip}
          aria-label="Getting started with Gecko360"
        >
          <div>
            <span>
              <b>Free</b> core controls
            </span>
            <span>
              <b>Off</b> until you enable it
            </span>
            <span>
              <b>No</b> website account needed
            </span>
          </div>
        </div>

        <section
          className={styles.section}
          id="features"
          aria-labelledby="features-title"
        >
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Less clicking. More learning.</p>
            <h2 id="features-title">Stay with the explanation.</h2>
            <p>
              The everyday tools are free, so you can get straight to your next
              lecture.
            </p>
          </div>
          <div className={styles.featureGrid}>
            {features.map((feature) => (
              <article className={styles.featureCard} key={feature.title}>
                <span className={styles.featureIcon} aria-hidden="true">
                  {feature.icon}
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className={styles.sectionAlt}
          id="screenshots"
          aria-labelledby="screens-title"
        >
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>See it in action</p>
            <h2 id="screens-title">Familiar lecture. Better controls.</h2>
            <p>
              Explore the current interface. Select any screenshot to see it at
              full size.
            </p>
          </div>
          <div className={styles.screenGrid}>
            {screenshots.map((shot) => (
              <figure className={styles.screenCard} key={shot.file}>
                <a
                  className={styles.screenImage}
                  href={`${screenshotRoot}/${shot.file}.webp`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${shot.title} screenshot at full size (opens in a new tab)`}
                >
                  <Image
                    src={`${screenshotRoot}/${shot.file}.webp`}
                    alt={shot.alt}
                    width={1280}
                    height={800}
                    sizes="(max-width: 900px) 100vw, 50vw"
                    loading="lazy"
                    unoptimized
                  />
                  <span className={styles.zoomHint} aria-hidden="true">
                    View full size ↗
                  </span>
                </a>
                <figcaption>
                  <span className={styles.pill}>{shot.tag}</span>
                  <h3>{shot.title}</h3>
                  <p>{shot.copy}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section
          className={styles.section}
          id="compare"
          aria-labelledby="compare-title"
        >
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Simple plans</p>
            <h2 id="compare-title">Start free. Make it yours.</h2>
            <p>
              Keep the essentials for free, or add more ways to customize your
              study setup.
            </p>
          </div>
          <div className={styles.compareGrid}>
            <article className={styles.priceCard}>
              <p className={styles.priceLabel}>Gecko360 Free</p>
              <h3>Ready for your next lecture.</h3>
              <p className={styles.price}>
                $0 <small>always free</small>
              </p>
              <ul className={styles.featureList}>
                {freeFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a className={styles.secondaryCta} href={GECKO_STORE_URL}>
                Add to Chrome <span aria-hidden="true">↗</span>
              </a>
              <p className={styles.cardNote}>
                No Gecko360 website account is required.
              </p>
            </article>
            <article
              className={`${styles.priceCard} ${styles.priceCardPremium}`}
            >
              <p className={styles.priceLabel}>Gecko360 Premium</p>
              <h3>A setup that feels like you.</h3>
              <p className={styles.price}>
                $3.99 <small>USD / year</small>
              </p>
              <ul className={styles.featureList}>
                {premiumFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a className={styles.primaryCta} href="#upgrade">
                How to buy Premium <span aria-hidden="true">↓</span>
              </a>
              <p className={styles.cardNote}>
                Billed yearly. Renews annually unless canceled.
              </p>
            </article>
          </div>
          <p className={styles.trialNote}>
            <strong>Try Premium for seven days.</strong> Open Plans &amp; Help in Gecko360
            and confirm your email. No card required; the trial ends
            automatically without a charge.
          </p>
          <div
            className={styles.upgradeGuide}
            id="upgrade"
            aria-labelledby="upgrade-title"
          >
            <div>
              <p className={styles.eyebrow}>Already installed?</p>
              <h3 id="upgrade-title">Upgrade inside Gecko360.</h3>
              <p>
                Your extension opens the checkout connected to your
                installation.
              </p>
            </div>
            <ol className={styles.upgradeSteps}>
              <li>
                <span aria-hidden="true">1</span>
                <div>
                  <h3>Open Gecko360</h3>
                  <p>Select Gecko360 in Chrome’s extensions menu.</p>
                </div>
              </li>
              <li>
                <span aria-hidden="true">2</span>
                <div>
                  <h3>Choose Plans &amp; Help</h3>
                  <p>Open Plans &amp; Help at the bottom of the popup.</p>
                </div>
              </li>
              <li>
                <span aria-hidden="true">3</span>
                <div>
                  <h3>Buy Premium</h3>
                  <p>
                    Choose Buy Premium to continue to ExtensionPay checkout.
                  </p>
                </div>
              </li>
            </ol>
          </div>
          <p className={styles.finePrint}>
            First paid charge refundable when requested within seven calendar
            days. Renewal charges are non-refundable except where legally
            required. <Link href="/gecko360/terms">Read the terms</Link>.
          </p>
        </section>

        <section
          className={styles.sectionAlt}
          id="get-started"
          aria-labelledby="start-title"
        >
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>A quick setup</p>
            <h2 id="start-title">Ready for your next “wait, what?”</h2>
          </div>
          <ol className={styles.setupSteps}>
            <li>
              <span>01</span>
              <h3>Add it to Chrome.</h3>
              <p>
                Install Gecko360 from the Chrome Web Store. Pin it to your
                toolbar for easy access.
              </p>
              <a href={GECKO_STORE_URL}>Add to Chrome ↗</a>
            </li>
            <li>
              <span>02</span>
              <h3>Enable on Echo360.</h3>
              <p>
                Open the extension, review the disclosure, and choose{" "}
                <strong>Enable on Echo360</strong>. You control when it runs.
              </p>
            </li>
            <li>
              <span>03</span>
              <h3>Open a lesson.</h3>
              <p>
                Sign in to Echo360 as usual and open a supported lesson. Your
                Gekko keeps the controls close by.
              </p>
            </li>
          </ol>
        </section>

        <section
          className={styles.section}
          id="faq"
          aria-labelledby="faq-title"
        >
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Good to know</p>
            <h2 id="faq-title">A few useful answers.</h2>
          </div>
          <div className={styles.faqGrid}>
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          className={styles.sectionAlt}
          id="support"
          aria-labelledby="support-title"
        >
          <div className={styles.supportCard}>
            <div>
              <p className={styles.eyebrow}>
                Built by a student. Here to help.
              </p>
              <h2 id="support-title">
                Back to the good part.
                <br />
                Learning.
              </h2>
              <p>
                Add Gecko360 to Chrome, or email Rick for help with setup,
                accessibility, billing, or feedback.
              </p>
            </div>
            <div className={styles.supportLinks}>
              <a className={styles.primaryCta} href={GECKO_STORE_URL}>
                Add to Chrome <span aria-hidden="true">↗</span>
              </a>
              <a href="mailto:rick@fourthcanal.com?subject=Gecko360%20support">
                Email Gecko360 support
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
