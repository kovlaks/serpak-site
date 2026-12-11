export type ChristmasMarqueeContent = {
  label: string;
  href: string;
  cta: readonly [firstLine: string, secondLine: string];
  pause: string;
  resume: string;
  items: readonly ({ title: string; subtitle: string } | "cta")[];
};

export const polishChristmasMarquee: ChristmasMarqueeContent = {
  label: "Boże Narodzenie",
  href: "/pl/boze-narodzenie",
  cta: ["Kliknij, aby dowiedzieć się więcej", "i odebrać świąteczny prezent"],
  pause: "Wstrzymaj animację świąteczną",
  resume: "Wznów animację świąteczną",
  items: [
    { title: "Boże Narodzenie", subtitle: "WIĘCEJ NIŻ TRADYCJA" },
    { title: "Nadzieja", subtitle: "KTÓRA PRZYSZŁA NA ŚWIAT" },
    "cta",
    { title: "Jezus Chrystus", subtitle: "NARODZIŁ SIĘ ZBAWICIEL" },
    { title: "Światło", subtitle: "KTÓRE ROZJAŚNIA CIEMNOŚĆ" },
    "cta",
  ],
};
