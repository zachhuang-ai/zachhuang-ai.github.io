import type { PagesConfig } from "../types";

export const PAGES: PagesConfig = {
    home: {
        title: "About",
        subtitle: "",
        isActive: true,
    },
    "selected-work": {
        title: "Selected Work",
        subtitle: "Selected projects spanning computer vision, video understanding, reinforcement learning, and physical AI.",
        isActive: true,
    },
    research: {
        title: "Research",
        subtitle: "Beyond interaction understanding and physical intelligence, I have also used AI-assisted methods to explore causal modeling of cumulative advantage through public data and computational simulation.",
        isActive: true,
    },
    writing: {
        title: "Writing",
        subtitle: "Essays and technical notes on building AI systems, studying intelligence, and turning research ideas into products.",
        isActive: false,
    },
    timeline: {
        title: "Timeline",
        subtitle: "A chronological view of my work, research, products, and career milestones.",
        isActive: false,
    },
};
