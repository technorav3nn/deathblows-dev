<template>
	<div class="flex justify-between flex-row items-center pb-2">
		<div class="flex flex-row gap-3 items-center">
			<img src="/pfp.png" width="50" height="50" class="size-8 rounded-full" />
			<NuxtLink href="/" class="text-base items-center">death_blows</NuxtLink>
		</div>
		<div class="flex flex-row gap-3 items-center">
			<NuxtLink class="text-base aria-[current='page']:text-primary" href="/projects">projects</NuxtLink>
			<NuxtLink class="text-base" href="/blog">blog</NuxtLink>
		</div>
	</div>
</template>
