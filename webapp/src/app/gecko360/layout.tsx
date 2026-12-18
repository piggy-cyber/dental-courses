import type { Metadata } from "next";
import {
  GeckoFooter,
  GeckoHeader,
  geckoStyles as styles,
} from "@/components/gecko360/GeckoShell";

const description =
  "Gecko360 adds focused speed, caption, transcript, shortcut, and theme controls to supported Echo360 lesson players.";

export const metadata: Metadata = {
  metadataBase: new URL("https://fourthcanal.com"),
  applicationName: "Gecko360",
  title: {
    default: "Gecko360 — Better controls for Echo360 lessons",
    template: "%s | Gecko360",
  },
  description,
  manifest: null,
  authors: [{ name: "Rick Ahn" }],
  creator: "Rick Ahn",
  publisher: "Rick Ahn",
  icons: {
    icon: [
      {
        url: "https://fourthcanal.com/gecko360/gecko360-icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "https://fourthcanal.com/gecko360/gecko360-icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    type: "website",
    siteName: "Gecko360",
    url: "https://fourthcanal.com/gecko360",
    title: "Gecko360 — Better controls for Echo360 lessons",
    description,
    images: [
      {
        url: "https://fourthcanal.com/gecko360/release-2.0.2/playback.webp",
        width: 1280,
        height: 800,
        alt: "Current Gecko360 floating Gekko and playback settings",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gecko360 — Better controls for Echo360 lessons",
    description,
    images: ["https://fourthcanal.com/gecko360/release-2.0.2/playback.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Gecko360Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.site} data-gecko360-root="true">
      <a className={styles.skipLink} href="#gecko-main">
        Skip to Gecko360 content
      </a>
      <GeckoHeader />
      {children}
      <GeckoFooter />
    </div>
  );
}
