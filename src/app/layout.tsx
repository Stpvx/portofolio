import type { Metadata } from "next";
import { Anton, Archivo, Instrument_Serif } from "next/font/google";

// CSS first so tokens resolve against the font variables.
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stephen Jonathan Onggowarsito — Creative Technologist",
  description:
    "Portfolio of Stephen Jonathan Onggowarsito, a creative technologist in Surabaya working across front-end engineering, photography, retouching, graphic design and motion.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${archivo.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <div id="webgl-root" aria-hidden="true" />
        <div className="hud">{children}</div>
      </body>
    </html>
  );
}
