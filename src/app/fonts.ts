import { Archivo, Instrument_Sans, JetBrains_Mono } from "next/font/google";

/** Display: wayfinding-style grotesk, used condensed via the wdth axis. */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

/** Body copy. */
export const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-instrument",
  display: "swap",
});

/** Board data: codes, domains, times, labels. */
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});
