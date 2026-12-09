import { defineContentConfig, defineCollection, z } from "@nuxt/content";

/** taken from my old site, https://github.com/technorav3nn/deathblows.dev/blob/main/content.config.ts */
export default defineContentConfig({
	collections: {
		blog: defineCollection({
			type: "page",
			source: "blog/*.md",
			schema: z.object({
				date: z.date(),
				tags: z.array(z.string()),
			}),
		}),
		pages: defineCollection({
			type: "page",
			source: "pages/*.md",
		}),
	},
});
