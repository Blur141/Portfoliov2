import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohammed Niyas NF — Linux Engineer & Cybersecurity Enthusiast",
  description:
    "Linux Engineer with 2 years of enterprise experience in Oracle Linux and Ubuntu environments. Actively transitioning into cybersecurity. Based in Dubai, UAE.",
  keywords: [
    "Linux Engineer",
    "Cybersecurity",
    "Dubai",
    "Oracle Linux",
    "SOC",
    "NOC",
    "ORION IDS",
    "Mohammed Niyas",
  ],
  authors: [{ name: "Mohammed Niyas NF" }],
  openGraph: {
    title: "Mohammed Niyas NF — Linux Engineer & Cybersecurity Enthusiast",
    description:
      "Linux Engineer actively transitioning into cybersecurity. Builder of ORION IDS. Based in Dubai, UAE.",
    type: "website",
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Prevent flash: set theme before React hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme')||'dark';var el=document.documentElement;el.setAttribute('data-theme',t);if(t==='light'){var v={'--background':'#f5f5f5','--foreground':'#0a0a0a','--surface':'#ffffff','--elevated':'#ededed','--border':'#d4d4d4','--border-hover':'#a3a3a3','--muted':'#525252','--dim':'#737373','--dimmer':'#a3a3a3','--accent':'#059669','--accent-hover':'#047857','--accent-vivid':'#10b981','--accent-vivid-hover':'#059669','--accent-on-vivid':'#ffffff','--accent-05':'rgba(5,150,105,0.05)','--accent-10':'rgba(5,150,105,0.10)','--accent-20':'rgba(5,150,105,0.20)','--accent-30':'rgba(5,150,105,0.30)'};Object.keys(v).forEach(function(k){el.style.setProperty(k,v[k]);});}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
