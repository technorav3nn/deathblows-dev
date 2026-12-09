<script setup lang="ts">
defineRouteRules({
	prerender: true,
});

const { data: posts } = await useAsyncData(() => queryCollection("blog").order("date", "DESC").all());

if (!posts.value) {
	throw createError({
		statusCode: 404,
		statusMessage: "Blog posts not found",
		fatal: true,
	});
}

prerenderRoutes(posts.value.map((post) => post.path));
</script>

<template>
	<div class="mt-2" />
	<p class="text-lg text-primary border-default border-b border-dashed">
		blog posts
		<span>
			<UButton size="xs" variant="soft" to="/rss.xml" icon="pixel-rss">rss feed</UButton>
		</span>
	</p>
	<UBlogPosts orientation="vertical" class="mt-2" :ui="{ base: 'gap-1!' }">
		<BlogPost v-for="post in posts" :key="post.id" :post="post" />
	</UBlogPosts>
</template>
