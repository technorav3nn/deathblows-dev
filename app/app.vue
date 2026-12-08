<script setup lang="ts">
useHead({
	meta: [{ name: "viewport", content: "width=device-width, initial-scale=1" }],
	link: [{ rel: "icon", href: "/favicon.ico" }],
	htmlAttrs: {
		lang: "en",
	},
});

const title = "Nuxt Starter Template";
const description =
	"A clean slate for your next Nuxt app. Everything you need to start, nothing you'll delete. Nuxt UI, Tailwind CSS, TypeScript and ESLint, configured and ready to go.";

useSeoMeta({
	title,
	description,
	ogTitle: title,
	ogDescription: description,
	ogImage: "https://ui.nuxt.com/assets/templates/nuxt/starter-light.png",
	twitterCard: "summary_large_image",
});

const links = [
	{
		label: "Docs",
		to: "https://ui.nuxt.com/docs/getting-started",
		target: "_blank" as const,
	},
	{
		label: "Components",
		to: "https://ui.nuxt.com/docs/components",
		target: "_blank" as const,
	},
	{
		label: "Templates",
		to: "https://ui.nuxt.com/templates",
		target: "_blank" as const,
	},
];
</script>

<template>
	<UApp>
		<UContainer class="pt-4">
			<div class="flex justify-between flex-row items-center border-b border-default">
				<div class="flex flex-row gap-3 items-center py-2">
					<img src="/pfp.png" width="50" height="50" class="size-8 rounded-full" />
					<div class="text-base items-center">death's cute website :3</div>
				</div>
				<div class="flex flex-row gap-3 items-center">
					<a class="text-base aria-[current='page']:text-primary" href="/">home</a>
					<a class="text-base" href="/blog">blog</a>
				</div>
			</div>
			meow
		</UContainer>
	</UApp>
</template>
