import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const research = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/research" }),
    schema: z.object({
        title: z.string(),
        "sub-title": z.string().optional(),
        rank: z.number(),
        date: z.string().optional(),
        description: z.string().optional(),
        "current-direction": z.string().optional(),
        current_direction: z.string().optional(),
        publications: z.array(z.object({
            title: z.string(),
            author: z.string().optional(),
            date: z.string().optional(),
            journal: z.string().optional(),
            jouranl: z.string().optional(),
            external_url: z.string().optional(),
            "external-url": z.string().optional(),
            timeline: z.boolean().optional(),
            status: z.string().optional(),
            description: z.string().optional(),
        })).optional(),
        image: z.string().optional(),
        tags: z.array(z.string()).optional(),
    }),
});

const selectedWork = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/selected-work" }),
    schema: z.object({
        title: z.string(),
        "sub-title": z.string().optional(),
        date: z.string().optional(),
        description: z.string().optional(),
        author: z.string().optional(),
        tags: z.array(z.string()).optional(),
        external_url: z.string().optional(),
        image: z.string().optional(),
    }),
});

const bio = defineCollection({
    loader: glob({ pattern: "bio.md", base: "./src/content" }),
    schema: z.object({
        name: z.string(),
        avatar: z.string().optional(),
        shortBio: z.string().optional(),
        institution: z.string().optional(),
    }),
});

export const collections = {
    'research': research,
    'selected-work': selectedWork,
    'bio': bio,
};
