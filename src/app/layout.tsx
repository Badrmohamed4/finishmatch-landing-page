import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Join FinishMatch — Apply as a Verified Finishing Company",
  description:
    "Become one of the first verified finishing companies on Egypt's upcoming platform connecting homeowners with trusted contractors. Apply for early onboarding.",
  openGraph: {
    title: "Join FinishMatch",
    description:
      "Become one of the first verified finishing companies on Egypt's upcoming platform connecting homeowners with trusted contractors.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
