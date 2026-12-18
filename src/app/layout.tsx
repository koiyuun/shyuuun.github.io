import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import { SoundProvider } from "@/components/providers/sound-provider";
import "./globals.css";
import { SITE_URL } from "@/constants";

// The document must choose its first frame before the browser paints the homepage.
const introScript = `(() => {
  if ((location.pathname !== "/" && location.pathname !== "/index.html") ||
      location.hash ||
      performance.getEntriesByType("navigation")[0]?.type !== "navigate" ||
      !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
  try {
    if (sessionStorage.getItem("portfolio-intro-seen")) return;
    sessionStorage.setItem("portfolio-intro-seen", "1");
  } catch {}
  const root = document.documentElement;
  root.dataset.homeIntro = "show";
  setTimeout(() => {
    if (root.dataset.homeIntro === "show") delete root.dataset.homeIntro;
  }, 6000);
})();`;

const allo = localFont({
  src: "../../node_modules/allo-font/fonts/webfonts/AlloVariable.woff2",
  weight: "100 900",
  display: "optional",
  variable: "--font-allo",
});

const socialImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Frederick Vigilia, Software Developer in Manila, Philippines",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Frederick Vigilia — Software Developer",
    template: "%s | Frederick Vigilia",
  },
  description:
    "Frederick Vigilia is a full stack developer based in Manila, Philippines, specializing in mobile and web apps with React, Next.js, and Flutter.",
  keywords: [
    "Frederick Vigilia",
    "Software Developer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Flutter",
    "Manila",
    "Philippines",
    "Web Developer",
    "Mobile Developer",
  ],
  authors: [{ name: "Frederick Vigilia" }],
  creator: "Frederick Vigilia",
  icons: {
    icon: { url: "/fred-avatar.jpeg", type: "image/jpeg", sizes: "128x128" },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Frederick Vigilia — Software Developer",
    description:
      "Full stack developer based in Manila, Philippines. Building mobile and web apps with React, Next.js, and Flutter.",
    siteName: "Frederick Vigilia",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frederick Vigilia — Software Developer",
    description:
      "Full stack developer based in Manila, Philippines. Building mobile and web apps.",
    images: [socialImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${allo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
        >
          <SoundProvider>
            {children}
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
