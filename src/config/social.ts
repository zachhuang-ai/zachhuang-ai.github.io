import type { SocialLink } from "../types";

export const SOCIALS: SocialLink[] = [
    {
        name: "Github",
        href: "https://github.com/zachhuang6-design",
        linkTitle: `Zach Huang on GitHub`,
        isActive: true,
    },
    {
        name: "Mail",
        href: "mailto:zhuang52@cs.washington.edu",
        linkTitle: `Email Zach Huang`,
        isActive: true,
    },
];

export const SOCIAL_ICONS: Record<string, string> = {
    Github: "Github",
    Mail: "Mail",
    Linkedin: "LinkedIn",
    "Google Scholar": "GoogleScholar",
    X: "Twitter",
};
