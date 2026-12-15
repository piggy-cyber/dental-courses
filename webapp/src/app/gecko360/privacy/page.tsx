import type { Metadata } from "next";
import Link from "next/link";
import { GeckoLegalPage, geckoStyles as styles } from "@/components/gecko360/GeckoShell";

const description =
  "How Gecko360 processes lesson, preference, billing-access, download, and support information.";

export const metadata: Metadata = {
  title: { absolute: "Gecko360 Privacy Policy" },
  description,
  alternates: { canonical: "https://fourthcanal.com/gecko360/privacy" },
  openGraph: {
    type: "article",
    siteName: "Gecko360",
    url: "https://fourthcanal.com/gecko360/privacy",
    title: "Gecko360 Privacy Policy",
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

export default function Gecko360PrivacyPage() {
  return (
    <GeckoLegalPage
      eyebrow="Gecko360 legal"
      title="Privacy Policy"
      intro="This policy explains what the Gecko360 Chrome extension and these Gecko360 information pages process, why they process it, and the choices you control."
    >
      <section>
        <h2>Scope and product boundary</h2>
        <p>
          Gecko360 is an independent Chrome extension for supported Echo360 lesson-player
          pages. This release does not discover, restyle, or modify Echo360 Courses, Library,
          or section pages. It does not record or resume lesson positions, and it does not
          ask for your school password.
        </p>
        <p>
          Gecko360 uses your existing authorized Echo360 browser session only to provide
          the lesson tools you request. Echo360, Chrome, ExtensionPay, Stripe, and your
          school have their own privacy practices.
        </p>
        <p>
          A DOM-inert caption-source preloader may start on native Courses, Library, and
          section routes so caption sources remain available if Echo360 navigates into a
          lesson without a full page reload. It observes resource-timing names in memory,
          does not read or alter the visible native page, and discards non-lesson
          observations.
        </p>
      </section>

      <section>
        <h2>Information processed on your device</h2>
        <p>To provide its visible features, Gecko360 may process:</p>
        <ul>
          <li>The current supported Echo360 lesson URL and title.</li>
          <li>Player state needed to show speed, caption, Focus, and shortcut controls during the open lesson.</li>
          <li>Caption cues, transcript text, and caption resource addresses available to your authorized lesson.</li>
          <li>The availability and labels of video-download choices that Echo360 exposes to your signed-in account.</li>
          <li>Your Gecko360 settings, selected theme, caption preferences, shortcut choices, and controller visibility.</li>
          <li>The TXT or VTT download you expressly request.</li>
        </ul>
        <p>
          Gecko360 does not intentionally read or store passwords, authentication cookies,
          full payment-card numbers, health information, advertising identifiers, or data
          from unsupported websites.
        </p>
      </section>

      <section>
        <h2>Local storage, downloads, and deletion</h2>
        <p>
          Gecko360 stores preferences and its smaller Premium-entitlement cache in local
          Chrome extension storage. The packaged ExtensionPay library normally uses Chrome
          Sync storage for its installation date, installation-specific access key, and
          latest user record, with a local extension-storage fallback if Sync is unavailable.
          Those billing-access values may therefore follow your Chrome profile&apos;s Sync
          settings. Gecko360 does not save lesson playback positions or maintain a
          course-browsing history. Caption text is processed for the current lesson and is
          saved as a file only when you request a TXT or VTT download. A Premium
          video-download request opens only the choices Echo360 already permits for the
          current signed-in lesson; Gecko360 does not reconstruct, scrape, or unlock a
          restricted media stream.
        </p>
        <p>
          During a requested VTT export, Gecko360 briefly examines the URL, final URL,
          suggested filename, MIME type, and referrer of newly created downloads only to
          identify and rename the requested Echo360 transcript. It does not store that
          metadata and leaves unrelated downloads unchanged.
        </p>
        <p>
          Local extension data remains in your Chrome profile until you reset Gecko360 or
          remove the extension. Downloaded files remain on your computer until you delete
          them. Removing Gecko360 does not automatically cancel a paid subscription; use
          subscription management before removal when needed.
        </p>
      </section>

      <section>
        <h2>Premium trial, payment, and access recovery</h2>
        <p>
          Gecko360 uses <a href="https://extensionpay.com/">ExtensionPay</a> to start the
          seven-day no-card trial, verify Premium access, restore access, and open
          subscription management. Purchasing Premium opens an ExtensionPay payment page
          backed by Stripe. You can review <a href="https://extensionpay.com/">ExtensionPay&apos;s
          privacy information</a> and <a href="https://stripe.com/privacy">Stripe&apos;s privacy
          policy</a> on their websites.
        </p>
        <p>
          ExtensionPay&apos;s latest user record can include a billing email and trial or
          subscription status, alongside its installation date and installation-specific
          access key. Gecko360 keeps a separate local access cache with the status, plan
          interval, access deadlines, and last successful verification time. Stripe
          processes payment details; Gecko360 does not receive or store your full card
          number.
        </p>
        <p className={styles.legalCallout}>
          Gecko360 does not add your Echo360 activity, lesson titles, captions, transcripts,
          school credentials, or downloads to ExtensionPay or Stripe requests.
        </p>
      </section>

      <section>
        <h2>Network access and service providers</h2>
        <p>
          Gecko360 connects to supported Echo360 domains to provide lesson features using
          your authorized session. Gecko360 may ask ExtensionPay to refresh plan or
          entitlement status when a supported lesson opens and during bounded refreshes
          while that lesson remains open; the popup and Settings can also request status
          when they open or regain focus. Those requests do not include Echo360 activity,
          lesson titles, captions, transcripts, school credentials, or downloads. Stripe
          processes a payment only when you choose to purchase. Chrome handles extension
          storage and requested file downloads.
        </p>
        <p>
          The developer may see billing email, customer, subscription, and transaction
          records in ExtensionPay or Stripe when needed for access recovery, support,
          refunds, fraud prevention, taxes, accounting, or legal compliance. Financial
          records may be retained when required by law or provider policy.
        </p>
        <p>
          When Gecko360 contacts ExtensionPay, ExtensionPay receives ordinary network
          request information such as the requesting IP address and browser request
          headers. When you use Stripe&apos;s checkout, payment, or subscription-management
          services, Stripe may process an IP address, browser or device signals, and
          approximate location derived from the IP address for payment processing, security,
          fraud prevention, tax, and legal compliance. Gecko360 does not request GPS or
          precise device location and does not add Echo360 activity, lesson titles, captions,
          transcripts, school credentials, or downloads to those provider requests.
        </p>
      </section>

      <section>
        <h2>No advertising, sale, or product analytics</h2>
        <p>
          Gecko360 does not sell personal information, show advertising, build unrelated
          profiles, or transfer Echo360 lesson data to the developer, ExtensionPay, or
          Stripe. The extension contains no product analytics.
        </p>
        <p>
          These Gecko360 web pages do not load the site&apos;s Vercel Web Analytics or Speed
          Insights components. The hosting provider may still process standard request data
          such as an IP address, browser information, requested URL, and timestamp in
          operational or security logs.
        </p>
      </section>

      <section>
        <h2>Chrome permissions</h2>
        <p>Gecko360 requests only the permissions needed for its disclosed features:</p>
        <ul>
          <li><strong>Echo360 host access</strong> to run the lesson tools on supported Echo360 pages.</li>
          <li><strong>Storage</strong> for your settings and Premium access status.</li>
          <li><strong>Downloads</strong> for TXT or VTT files you request. Echo360 itself handles any permitted video file you select in its Download Assets window.</li>
          <li><strong>Scripting and web navigation</strong> to activate the lesson tools after supported navigation.</li>
        </ul>
      </section>

      <section>
        <h2>Chrome Web Store Limited Use</h2>
        <p>
          Gecko360&apos;s use and transfer of information received from Chrome APIs complies
          with the Chrome Web Store User Data Policy, including the Limited Use
          requirements. Data is used only to provide or improve Gecko360&apos;s disclosed,
          user-facing functionality.
        </p>
        <p>
          Data is not transferred for advertising, unrelated profiling, credit decisions,
          or sale. Echo360 lesson data is not made available for human reading except when
          you affirmatively include it in a support request, when required for security or
          abuse review, when required by law, or after aggregation and anonymization.
          Billing and account records may be reviewed only when needed to administer the
          payment relationship you choose, including access recovery, subscription support,
          refunds, fraud prevention, taxes, accounting, or legal compliance.
        </p>
      </section>

      <section>
        <h2>Support messages and your choices</h2>
        <p>
          Emailing support sends the information you choose to include through your email
          provider. Gecko360 does not attach diagnostics, lesson data, captions, or files
          automatically. Avoid sending school passwords, protected health information, or
          other sensitive records.
        </p>
        <p>
          You can disable Gecko360 controls in Settings, reset local preferences, remove
          the extension, delete downloaded files, manage or cancel the annual subscription,
          and request access, correction, or deletion of developer-controlled personal
          information where applicable.
        </p>
      </section>

      <section>
        <h2>Changes, contact, and independence</h2>
        <p>
          Material policy changes will appear here with a new effective date and, when
          required, in the Chrome Web Store listing. Questions and privacy requests can be
          sent to <a href="mailto:rick@fourthcanal.com?subject=Gecko360%20privacy">rick@fourthcanal.com</a>.
        </p>
        <p>
          Gecko360 is operated independently by Rick Ahn. It is not affiliated with,
          endorsed by, sponsored by, or an official product of Echo360, Google, the Chrome
          Web Store, or any school or university. Read the <Link href="/gecko360/terms">Gecko360 Terms</Link>.
        </p>
      </section>
    </GeckoLegalPage>
  );
}
