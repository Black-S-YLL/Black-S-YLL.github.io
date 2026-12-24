import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const BLOG_PATH = "src/content/posts";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z
      .object({
        author: z.string().default(config.site.author),
        pubDatetime: z.union([z.date(), z.string()]).optional(),
        // Daily notes are delivered by the publishing pipeline with a bare
        // `published` date. Accept that contract as well as the native field.
        published: z.union([z.date(), z.string()]).optional(),
        updated: z.union([z.date(), z.string()]).optional(),
        modDatetime: z.date().optional().nullable(),
        title: z.string(),
        featured: z.boolean().optional(),
        category: z.string().default("工程笔记"),
        readingTime: z.number().optional(),
        displayTitle: z.string().optional(),
        draft: z.boolean().optional(),
        tags: z.array(z.string()).default(["others"]),
        ogImage: image().or(z.string()).optional(),
        description: z.string(),
        lang: z.string().optional(),
        canonicalURL: z.string().optional(),
        hideEditPost: z.boolean().optional(),
        hideToc: z.boolean().optional(),
        // An empty value means "not set", so the site timezone applies.
        timezone: z
          .string()
          .optional()
          .transform(tz => tz || undefined),
      })
      .transform(post => {
        const rawDate = post.pubDatetime ?? post.published;
        if (!rawDate) throw new Error("post needs pubDatetime or published");
        const pubDatetime =
          rawDate instanceof Date
            ? rawDate
            : /^\d{4}-\d{2}-\d{2}$/.test(rawDate)
              ? new Date(`${rawDate}T00:00:00+08:00`)
              : new Date(rawDate);
        if (Number.isNaN(pubDatetime.getTime())) {
          throw new Error(`invalid publication date: ${String(rawDate)}`);
        }
        return { ...post, pubDatetime, draft: post.draft ?? false };
      }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    eyebrow: z.string().optional(),
    headline: z.string().optional(),
    lede: z.string().optional(),
    primaryCta: z.string().optional(),
    secondaryCta: z.string().optional(),
    terminalTitle: z.string().optional(),
    terminalLines: z.array(z.string()).optional(),
    nowTitle: z.string().optional(),
    nowUpdated: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const collections = { posts, pages };
