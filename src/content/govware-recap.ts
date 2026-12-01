import { founder } from "@/content/about-data";
import { govware2026 } from "@/content/announcement";

export type RecapPhoto = {
  src: string;
  srcLarge: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position for crops that would otherwise cut faces. */
  focus?: string;
};

export type RecapStat = { value: number | string; suffix?: string; label: string };

const dir = "/assets/govware/web";

function photo(
  name: string,
  width: number,
  height: number,
  alt: string,
  focus?: string,
): RecapPhoto {
  return { src: `${dir}/${name}-sm.webp`, srcLarge: `${dir}/${name}-lg.webp`, width, height, alt, focus };
}

export const govwareRecap = {
  eyebrow: "Event recap",
  title: "Axiler at GovWare 2026.",
  intro:
    "Axiler exhibited at GovWare 2026 in Singapore and shared its vision for securing applications in the age of AI. This recap highlights our founder's keynote, our discussions with security leaders, and the lighter moments at our booth.",
  dateline: `${govware2026.dates} | Sands Expo | Singapore`,
  hero: photo(
    "hero-image",
    2000,
    1377,
    `The Axiler booth ${govware2026.booth} at GovWare 2026, Sands Expo and Convention Centre, Singapore`,
    "50% 48%",
  ),
  stats: [
    { value: 3, label: "Days on the floor" },
    { value: govware2026.booth, label: "Booth at Sands Expo" },
    { value: 1, label: "Tech Talk on stage" },
    { value: 3, label: "Giveaway winners" },
  ] satisfies RecapStat[],

  speaker: {
    eyebrow: "Keynote",
    title: "On stage at GovWare.",
    photo: photo(
      "jubaer-speaker",
      2000,
      1125,
      `${founder.name}, Founder & CEO of Axiler, presenting at the GovWare 2026 Tech Talk stage`,
      "60% 50%",
    ),
    caption: `${founder.name}, Founder & CEO of Axiler, presenting at GovWare 2026.`,
    talk: "“Beyond human speed: Why agentic security will define the post Mythos era of application security.”",
    description:
      "In this session, Jubaer Al Nazi explained why traditional application security struggles to keep pace with modern threats, and how AI-powered protection closes the gap. As AI helps attackers find and exploit weaknesses faster than any human team can respond, he emphasized that defense has to move at the same pace. He explained how agentic security, where AI agents continuously find, validate, and help fix vulnerabilities, can close the gap between detection and response.",
  },

  conversations: {
    eyebrow: "On the floor",
    title: "Conversations that matter.",
    intro:
      "Over three days, our team engaged with security leaders, practitioners, and decision-makers to discuss the evolving challenges of application security, from faster release cycles and expanding API exposure to increasing compliance demands, limited security context, and the complexities of securing AI-driven development. These practical conversations also explored how agentic security could address these challenges across different environments.",
    feature: photo(
      "conversation-best",
      2000,
      1526,
      "Security leaders in conversation with the Axiler team at the GovWare 2026 booth",
      "50% 8%",
    ),
    photos: [
      photo("conversation-2", 1474, 1727, "A roundtable discussion at the Axiler booth", "50% 55%"),
      photo("conversation-4", 1280, 960, "Visitors talking with the Axiler team in front of the live demo screen"),
      photo("conversation-5", 960, 1280, "A live Axiler Resolve demo for visitors on the show floor", "50% 60%"),
      photo("conversation-1", 1536, 2048, "Seated discussion with security practitioners at Booth J37", "50% 60%"),
      photo("conversation-6", 960, 934, "The Axiler team welcoming visitors to the booth"),
      photo("conversation-3", 960, 1045, "A busy moment at the Axiler booth during GovWare 2026", "50% 55%"),
    ],
  },

  giveaway: {
    eyebrow: "Booth giveaway",
    title: "Meaningful conversations, a gesture of appreciation.",
    intro:
      "Thank you to everyone who stopped by and took part in our booth giveaway. Congratulations to our winners!",
    photos: [
      photo("giveway-3", 960, 1280, "A giveaway winner receiving their prize from the Axiler team", "50% 55%"),
      photo("giveway-2", 960, 1280, "A giveaway winner with an Axiler team member at the booth", "50% 55%"),
      photo("giveway-1", 960, 1280, "A giveaway winner collecting their prize at Booth J37", "50% 55%"),
    ],
  },

  team: {
    eyebrow: "The people",
    caption: "The team behind Axiler at GovWare 2026.",
    photo: photo("team-photo-1", 1280, 768, "The Axiler team at Booth J37, GovWare 2026", "50% 50%"),
    more: [
      photo("team-photo-3", 2000, 1500, "Axiler leadership and team members at the booth", "50% 55%"),
      photo("team-photo-2", 2000, 1500, "Axiler team members in front of the booth wall", "50% 55%"),
    ],
  },

  closing: {
    title: "Thank you, GovWare.",
    text: "Thank you to everyone who visited us, joined our session, and shared ideas with our team. We look forward to continuing these conversations.",
    primary: { label: "Talk to Our Team", href: "/book-a-call" },
    secondary: { label: "Learn more about Athena Suite", href: "/feature" },
  },

  seo: {
    title: "Axiler at GovWare 2026: Event Recap",
    description:
      "Highlights from Axiler at GovWare 2026 in Singapore: Jubaer Al Nazi's talk on agentic security, conversations with security leaders at Booth J37, the booth giveaway, and the team behind it.",
    keywords: [
      "GovWare 2026",
      "Axiler GovWare",
      "Singapore International Cyber Week",
      "agentic security",
      "application security",
      "event recap",
    ],
  },
};

export type GovWareRecap = typeof govwareRecap;
