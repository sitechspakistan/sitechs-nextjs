import { bricolage, instrumentSerif, jetbrainsMono } from "../fonts";
import "./globals.css";
import "../styles/header.css";
import "../styles/footer.css";
import "../styles/home.css";
import "../styles/services.css";
import "../styles/content-pages.css";
import "../styles/mobile.css";
import Header from "./includes/Header";
import Footer from "./includes/Footer";
import CookieConsent from "./components/CookieConsent";
import JsonLd from "./components/JsonLd";
import PageTransition from "./components/PageTransition";
import { SITE_URL, SITE_NAME, pages, organizationSchema } from "../data/seo";

// Each page sets its own title, description and canonical with pageMeta().
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: pages.home.title,
  description: pages.home.description,
  applicationName: SITE_NAME,
  // favicon.ico sits at the site root because some browsers and crawlers only
  // look for it there. Google wants a square icon in a multiple of 48px.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/assets/images/favicon/icon.svg", type: "image/svg+xml" },
      { url: "/assets/images/favicon/icon-96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/assets/images/favicon/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport = {
  themeColor: "#0b0b0c",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${bricolage.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
        <JsonLd data={organizationSchema} />
        <Header />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
