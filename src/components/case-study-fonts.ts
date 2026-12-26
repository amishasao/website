import localFont from "next/font/local";

// Heading fonts borrowed from the original presentation decks. Self-hosted
// for the same reason as the fonts in app/layout.tsx.
export const fontRaleway = localFont({
  src: "../app/fonts/Raleway-Variable.woff2",
  weight: "100 900",
  variable: "--font-raleway",
});

export const fontInstrument = localFont({
  src: [
    {
      path: "../app/fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../app/fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument",
});

// Chunky display face for Blank Slate's tile and headings
export const fontBricolage = localFont({
  src: "../app/fonts/BricolageGrotesque-Variable.woff2",
  weight: "400 800",
  variable: "--font-bricolage",
});

// Rounded display face from the CopyCat deck
export const fontLilita = localFont({
  src: "../app/fonts/LilitaOne-Regular.woff2",
  weight: "400",
  variable: "--font-lilita",
});

// Thin, techy display face from the Level of Theory Recommender deck
export const fontAdvent = localFont({
  src: "../app/fonts/AdventPro-Variable.woff2",
  weight: "400 700",
  variable: "--font-advent",
});
