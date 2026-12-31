import { Fraunces, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import SmoothScrollProvider from "../components/SmoothScrollProvider";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  title: "Het Kikani — Aspiring AI/ML Engineer | Data Science",
  description:
    "Portfolio of Het Kikani, an aspiring AI/ML engineer and Data Science student in Ahmedabad, India building practical machine learning applications, predictive models, and full-stack software.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
