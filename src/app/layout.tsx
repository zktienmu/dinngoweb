import type { Metadata } from "next";
import { Inter, Noto_Sans_TC } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { LangProvider } from "@/lib/i18n";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto-tc",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dinngo Labs — Better Technology, Simpler Finance",
  description:
    "Dinngo Labs builds DeFi infrastructure products including Portus (intent solver), Furucombo (DeFi aggregation), and Protocolink (developer SDK). $11B+ annual volume settled across 30+ countries.",
  openGraph: {
    title: "Dinngo Labs — Better Technology, Simpler Finance",
    description:
      "We build the rails that move money faster — from composable strategies to intent-based execution, our products power the next generation of financial infrastructure.",
    url: "https://dinngo.co",
    siteName: "Dinngo Labs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinngo Labs",
    description:
      "Better technology, simpler finance. $11B+ annual volume settled.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(t==null&&window.matchMedia("(prefers-color-scheme:dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})()`,
          }}
        />
      </head>
      <body className={`${inter.variable} ${notoSansTC.variable} font-sans antialiased`}>
        <LangProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
