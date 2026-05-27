import type { Metadata } from "next";
import Script from "next/script";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Precious Oaseru Osaro - Engineering Leader, Software Engineer & Mentor",
    template: "%s | oaseru.dev",
  },
  description: "Engineering leader who enjoys building products, solving hard problems, and developing high-performing teams. Building JustRever and Memory.",
  metadataBase: new URL("https://oaseru.dev"),
  openGraph: {
    type: "website",
    url: "https://oaseru.dev",
    title: "Precious Oaseru Osaro - Engineering Leader, Software Engineer & Mentor",
    description: "Engineering leader who enjoys building products, solving hard problems, and developing high-performing teams.",
    images: [{ url: "/image.png" }],
    siteName: "Oaseru",
  },
  twitter: {
    card: "summary_large_image",
    title: "Precious Oaseru Osaro - Engineering Leader, Software Engineer & Mentor",
    description: "Engineering leader who enjoys building products, solving hard problems, and developing high-performing teams.",
    images: ["/image.png"],
  },
  icons: {
    icon: "/image.png",
    apple: "/image.png",
  },
  other: {
    "theme-color": "#1a1a1a",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#1a1a1a] text-white">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-10">
          <Nav />
          <main>
            {children}
          </main>
          <Footer />
        </div>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-EZ00DDS180"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-EZ00DDS180');
          `}
        </Script>
      </body>
    </html>
  );
}
