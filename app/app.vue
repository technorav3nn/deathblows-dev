<script setup lang="ts">
useHead({
	meta: [{ name: "viewport", content: "width=device-width, initial-scale=1" }],
	link: [{ rel: "icon", href: "/favicon.ico" }],
	htmlAttrs: {
		lang: "en",
	},
});
</script>

<template>
	<Oneko skin="lavender" :follow-distance="55" :bubble-enabled="false" :speed="12" @state-change="console.log" />
	<UApp class="">
		<div>
			<div class="paw-bg-top">
				<div class="paw-bg-inner absolute"></div>
			</div>
			<UContainer
				class="relative z-999 bg-neutral-900 flex flex-col border-default border-r border-l max-w-[38rem] px-0! min-h-screen"
			>
				<!-- meow :3 -->
				<div class="h-1
				bg-[linear-gradient(to_right,#f38ba8_0_16.66%,#fab387_16.66%_33.33%,#f9e2af_33.33%_50%,#a6e3a1_50%_66.66%,#89b4fa_66.66%_83.33%,#cba6f7_83.33%)]""
				/>
				<UMain class="relative mt-2 min-h-auto! w-full">
					<Header class="border-b border-default px-2" />
					<div class="w-full max-w-(--ui-container) mx-auto px-2 mt-1">
						<NuxtPage />
					</div>
				</UMain>
			</UContainer>
		</div>
	</UApp>
</template>

<style scoped>
@keyframes move-bg {
	0% {
		mask-position: 0 0;
	}
	100% {
		mask-position: 64px 64px;
	}
}
.paw-bg-top {
	mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.8));
	position: fixed;
	inset: 0;
	pointer-events: none;
	overflow: hidden;
	z-index: 50;
	opacity: 6.7%;
}
.paw-bg-inner {
	position: absolute;
	inset: -50%;
	transform: rotate(-10deg);
	mask-repeat: repeat;
	mask-size: 64px 64px;
	mask-image: url("/paw-print.svg");
	background-image: repeating-linear-gradient(
		to bottom,
		#5bcefa 0 60px,
		#f5a9b8 60px 120px,
		#ffffff 120px 180px,
		#f5a9b8 180px 240px,
		#5bcefa 240px 300px
	);
	animation: move-bg 8s infinite linear;
}
</style>
