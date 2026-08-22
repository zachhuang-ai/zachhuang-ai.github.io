import type { PagesConfig } from "../types";

export const PAGES: PagesConfig = {
    home: {
        title: "About",
        subtitle: "",
        isActive: true,
    },
    "selected-work": {
        title: "Selected Work",
        subtitle: "Projects where machine learning, simulation, and careful evaluation meet real technical constraints.",
        isActive: true,
    },
    research: {
        title: "Research",
        subtitle: "I am interested in multimodal perception, video understanding, embodied AI, reinforcement learning, simulation, and foundation-model fine-tuning.",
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
