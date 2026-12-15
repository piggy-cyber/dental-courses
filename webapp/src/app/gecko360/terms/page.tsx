import type { Metadata } from "next";
import Link from "next/link";
import { GeckoLegalPage, geckoStyles as styles } from "@/components/gecko360/GeckoShell";

const description =
  "Terms for Gecko360 Free, the seven-day Premium trial, and the $3.99 annual Premium subscription.";

export const metadata: Metadata = {
  title: { absolute: "Gecko360 Terms of Service" },
  description,
  alternates: { canonical: "https://fourthcanal.com/gecko360/terms" },
  openGraph: {
    type: "article",
    siteName: "Gecko360",
    url: "https://fourthcanal.com/gecko360/terms",
    title: "Gecko360 Terms of Service",
    description,
    images: [
      {
        url: "https://fourthcanal.com/gecko360/premium-captions.png",
        width: 1280,
        height: 800,
        alt: "Gecko360 caption settings and lesson preview",
      },
    ],
  },
};

export default function Gecko360TermsPage() {
  return (
    <GeckoLegalPage
      eyebrow="Gecko360 legal"
      title="Terms of Service"
      intro="These terms apply to Gecko360 Free, the seven-day Premium trial, the paid annual subscription, and the Gecko360 information pages."
    >
      <section>
        <h2>Agreement and seller</h2>
        <p>
          By installing, accessing, purchasing, or using Gecko360, you agree to these
          terms. Rick Ahn is the independent developer and seller of Gecko360 Premium.
          Google, the Chrome Web Store, Echo360, and your school are not the seller.
        </p>
        <p className={styles.legalCallout}>
          Before paying, confirm that Stripe&apos;s checkout identifies Rick Ahn as the seller.
          If it displays a different seller name, checkout must not proceed and the public
          offering must be paused until the listing is corrected. Email rick@fourthcanal.com
          to report it.
        </p>
      </section>

      <section>
        <h2>Free access and Premium features</h2>
        <p>
          Gecko360 Free includes basic speed controls, TXT and VTT caption downloads, and
          the Default theme. Premium includes captions, Focus view, keyboard shortcuts,
          all Gecko360 interface themes, and a shortcut to video-download choices that
          Echo360 makes available to the signed-in user. Gecko360 does not bypass an
          instructor, institution, media, term, role, or interactive-poll download
          restriction. Features may be adjusted when necessary for
          compatibility, security, law, or Chrome Web Store policy, but paid access will not
          be represented as including a feature that is knowingly unavailable.
        </p>
      </section>

      <section>
        <h2>Seven-day no-card trial</h2>
        <p>
          An eligible installation may start one seven-day Premium trial without entering
          a payment card. The trial ends automatically. It does not automatically convert
          into a paid subscription. After the trial, Free features remain available unless
          you choose to purchase Premium.
        </p>
      </section>

      <section>
        <h2>Annual subscription, renewal, and cancellation</h2>
        <p>
          Gecko360 Premium is offered only at $3.99 USD per year. If checkout displays a
          different price, currency, or billing interval, checkout must not proceed and the
          public offering must be paused until it is corrected. ExtensionPay and Stripe
          process the subscription. An annual subscription may renew automatically at the
          disclosed price and interval until canceled through subscription management.
        </p>
        <p>
          Cancel before the renewal date to stop future charges. Cancellation stops future
          renewal and does not automatically refund a prior charge. If you cancel without a
          refund, Premium access normally continues through the paid term unless the payment
          provider, fraud prevention, or applicable law requires earlier termination.
        </p>
      </section>

      <section>
        <h2>Refund policy</h2>
        <p className={styles.legalCallout}>
          The first paid charge for Gecko360 Premium is refundable when the buyer requests
          the refund within seven calendar days after that charge. Renewal charges are
          non-refundable except where legally required.
        </p>
        <p>
          An approved eligible refund includes immediate subscription cancellation. Premium
          access ends when the payment provider records the cancellation, while Gecko360 Free
          features remain available.
        </p>
        <p>
          Send the request to <a href="mailto:rick@fourthcanal.com?subject=Gecko360%20refund">rick@fourthcanal.com</a>{" "}
          using the billing email when possible. Nothing in this policy limits non-waivable
          rights under applicable consumer law.
        </p>
      </section>

      <section>
        <h2>License and acceptable use</h2>
        <p>
          Gecko360 grants you a limited, personal, revocable, non-exclusive,
          non-transferable license to use the extension with content and services you are
          authorized to access. You may not use Gecko360 to bypass access controls, violate
          school or service rules, infringe intellectual-property rights, distribute
          malware, interfere with service operation, resell access, or misrepresent
          affiliation with the developer or another party.
        </p>
      </section>

      <section>
        <h2>Lecture content and third-party services</h2>
        <p>
          Gecko360 does not grant rights to lectures, captions, transcripts, recordings,
          course pages, or other third-party content. You are responsible for following the
          content owner&apos;s rules, your school&apos;s rules, and applicable law when viewing or
          saving captions.
        </p>
        <p>
          Echo360, Chrome, ExtensionPay, Stripe, the Chrome Web Store, and school systems
          are third-party services outside the developer&apos;s control. Their availability,
          terms, and technical changes may affect Gecko360.
        </p>
      </section>

      <section>
        <h2>Independent product and trademarks</h2>
        <p>
          Gecko360 is not affiliated with, endorsed by, sponsored by, or an official
          product of Echo360, Google, the Chrome Web Store, or any school or university.
          Echo360, Chrome, Google, and other names and marks belong to their respective
          owners. References identify compatibility only.
        </p>
      </section>

      <section>
        <h2>Availability, warranty, and liability</h2>
        <p>
          Gecko360 is provided on an as-is and as-available basis to the extent permitted
          by law. The developer does not guarantee uninterrupted compatibility, caption
          accuracy, transcript completeness, or availability of a third-party service.
          Gecko360 is a convenience tool, not official academic, accessibility,
          professional, medical, or legal guidance.
        </p>
        <p>
          To the extent permitted by law, the developer is not liable for indirect,
          incidental, special, consequential, or punitive losses arising from Gecko360 or a
          third-party service. Any liability that cannot lawfully be excluded remains
          subject to the protections and remedies required by applicable law.
        </p>
      </section>

      <section>
        <h2>Suspension, changes, and contact</h2>
        <p>
          Access may be suspended for fraud, abuse, unlawful use, material violation of
          these terms, or a provider requirement. Material changes to these terms will
          appear here with a new effective date. Continued use after a change means the
          revised terms apply, except where law requires a different form of notice or
          consent.
        </p>
        <p>
          Questions, access problems, cancellation help, or refund requests can be sent to{" "}
          <a href="mailto:rick@fourthcanal.com?subject=Gecko360%20terms">rick@fourthcanal.com</a>.
          Review the <Link href="/gecko360/privacy">Gecko360 Privacy Policy</Link> for data practices.
        </p>
      </section>
    </GeckoLegalPage>
  );
}
