import { GeistSans } from "geist/font/sans";
import localFont from "next/font/local";

// Handwriting for the name and page titles
const script = localFont({
  src: "./mrs-saint-delafield.woff2",
  variable: "--font-script",
  display: "swap",
});

// Small cut of Inter with the Yoruba and Igbo letters Geist doesn't have
const greetings = localFont({
  src: "./greetings.woff2",
  variable: "--font-greetings",
  display: "swap",
});

export const fontVariables = `${GeistSans.variable} ${script.variable} ${greetings.variable}`;
