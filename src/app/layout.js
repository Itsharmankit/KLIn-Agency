import { Outfit } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/site";
import "./globals.css";

const display = Outfit({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-outfit" });

export const metadata = {
  title: `${site.name}: branding, motion and web for SaaS founders`,
  description: "Branding, graphic design, motion design and web development for SaaS startups. Book a call.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={display.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
