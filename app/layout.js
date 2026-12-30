import { Geist, Geist_Mono, Poppins, Roboto } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { cookies } from "next/headers";
import { LanguageProvider } from "./i18n/LanguageProvider";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

const siteUrl = "https://nesrine-nasri.vercel.app";
const siteTitle = "Nesrine Nasri | Web Developer in Tunisia";
const siteDescription =
  "Explore Nesrine Nasri’s portfolio, a web developer from Tunisia passionate about building modern, functional, and user-friendly web applications. Discover her projects, technical skills, and professional experience.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: "Nesrine Nasri Portfolio",
  authors: [{ name: "Nesrine Nasri", url: siteUrl }],
  creator: "Nesrine Nasri",
  keywords: [
    "Nesrine Nasri",
    "web developer Tunisia",
    "React developer",
    "Next.js developer",
    "front-end development",
    "UI/UX design",
    "portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: siteTitle,
    description: siteDescription,
    siteName: "Nesrine Nasri Portfolio",
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    images: [
      {
        url: "/images/ProfessionalPhoto.png",
        alt: "Portfolio of Nesrine Nasri, web developer in Tunisia",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default async function RootLayout({ children }) {
  const cookieStore = await cookies();
  const savedLocale = cookieStore.get("portfolio-language")?.value;
  const locale = savedLocale === "fr" ? "fr" : "en";

  return (
    <html lang={locale}>
      <body className={`${roboto.variable} font-sans antialiased`}>
        <LanguageProvider initialLocale={locale}>
          <Navbar />
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
