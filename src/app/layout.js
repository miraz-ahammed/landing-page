import { Bricolage_Grotesque, Hind_Siliguri } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display" });
const body = Hind_Siliguri({ subsets: ["latin", "bengali"], weight: ["400", "500", "600"], variable: "--f-body" });

export const metadata = {
  title: { default: "Nexora | Web, App & Digital Solutions", template: "%s | Nexora" },
  description: "Nexora builds fast, secure websites, apps and digital products for growing businesses in Bangladesh and beyond.",
  keywords: ["web development", "app development", "UI/UX design", "digital agency", "Bangladesh"],
  openGraph: { title: "Nexora", description: "Fast, secure websites and apps for growing businesses.", type: "website" },
  robots: { index: true, follow: true },
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}