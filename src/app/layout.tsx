import type { Metadata } from "next";
import { Montserrat, Crimson_Text } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import ThemeToggle from "@/components/ThemeToggle";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const crimsonText = Crimson_Text({
  weight: ["400", "600", "700"],
  variable: "--font-crimson-text",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Andrew was Here",
  description: "just a blog made from scratch by Andrew Posadas",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${crimsonText.variable} ${montserrat.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider attribute="data-theme" defaultTheme="system">
          <div className="flex-grow flex flex-col">{children}</div>
          <footer className="w-full flex justify-center items-center py-4 space-x-4 z-30">
            <span className="italic">CreatedFromScratch by Andrew Posadas</span>
            <ThemeToggle />
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
