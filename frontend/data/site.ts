import type { PendulumOptions } from "@/lib/pendulum/engine";
import type { FontKey } from "@/data/fonts";

/**
 * Your hero. Change the words, links and colours here; everything on the page follows.
 *
 * questions: each one can link somewhere while it's showing (a page, a product, a booking form).
 *            Keep them short: two to four words fit best.
 * answer:    what the cord turns every question into. answerLink is where the headline goes then.
 * colors:    bg = the page, ink = the question, paper = the answer, tile = the tile,
 *            bg2 = the second background the cord reveals when wipe is true.
 * letters / logo: the tile shows your logo (a square PNG or SVG with a see-through background,
 *            put it in public/) or up to three letters. With neither, a simple orbit mark.
 */
export type Site = PendulumOptions & {
  title: string;
  description: string;
  brand: string;
  brandSub: string;
  cta: { label: string; href: string };
  tagline: string;
  link: { label: string; href: string };
  font: FontKey;
};

export const SITE: Site = {
  title: "APIHub — Your APIs. One Hub.",
  description: "Build APIs. Test them. Automate workflows. Manage the entire API lifecycle in one unified workspace.",

  brand: "api",
  brandSub: "hub",
  cta: { label: "Get Started", href: "#workspace" },

  questions: [
    { text: "Building APIs?", link: "#build" },
    { text: "Testing endpoints?", link: "#test" },
    { text: "Need mock servers?", link: "#mock" },
    { text: "Automating workflows?", link: "#automate" },
    { text: "Managing API lifecycle?", link: "#manage" },
  ],
  answer: "We got you.",
  answerLink: "#workspace",

  tagline: "Build · Test · Automate · Manage",
  link: { label: "apihub.dev", href: "#" },

  colors: { bg: "#ECE8E1", ink: "#626262", paper: "#17181B", tile: "#17181B", bg2: "#17181B" },
  wipe: false,
  font: "archivo",
  uppercase: true,
  letters: "AH",
  logo: "",
  speed: 1,
  tileScale: 1,
};