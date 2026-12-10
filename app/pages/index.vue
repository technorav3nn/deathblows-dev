<script setup lang="ts">
import { chip } from "#build/ui";
import { useLanyard } from "vue-lanyard";

type ChipColors = keyof (typeof chip)["variants"]["color"];

const STATUSES_TO_COLOR: Record<string, ChipColors> = {
	idle: "warning",
	online: "success",
	dnd: "error",
	offline: "neutral",
};

const STATUSES_TO_TEXT_COLOR: Record<string, string> = {
	idle: "text-warning",
	online: "text-success",
	dnd: "text-error",
	offline: "text-neutral",
};

const config = useRuntimeConfig();
const lanyard = useLanyard(config.public.discordId);

const data = computed(() => lanyard.data.value);
const chipColor = computed(() => {
	if (!data.value) return;
	const status = data.value.discord_status;
	return STATUSES_TO_COLOR[status];
});

const getAvatar = (hash: string, id: string, ext: string) => `https://cdn.discordapp.com/avatars/${id}/${hash}.${ext}`;
</script>

<template>
	<div class="space-y-4">
		<section>
			<p class="text-sm text-muted">18 - any pronouns</p>
			<p class="text-base">hai :3, my name is death, and mainly death_blows online</p>
			<p class="text-base">this is my (new) cute website</p>
		</section>
		<section>
			<p class="text-base">i love working on websites, discord bots, desktop apps, and libraries</p>
			<p class="text-base">im always interesting in learning more. right now im trying out C++! (kill me now)</p>
		</section>
		<section>
			<p class="text-base">im class of 2030 student at umass lowell, studying comp sci</p>
			<p class="text-sm text-muted">(i havent chosen my concentration just yet)</p>
		</section>
		<section>
			<p class="text-primary text-base">some stuff about me</p>
			<ul class="list-disc pl-5 *:text-sm">
				<li>my fav color is purple</li>
				<li>my fav type of music to listen is hardcore, crust, powerviolence and shoegaze</li>
				<li>evangelion is my favorite anime. gunsmith cats ova and you're under arrest are 2nd and 3rd!</li>
				<li>my first programming language, and my most hated, was python! fuck python!</li>
				<li>
					im
					<span
						class="bg-[linear-gradient(to_right,#FF218C_0_33.3%,#FFD800_33.3%_66.6%,#21B1FF_66.6%_100%)] bg-clip-text text-transparent"
						>pansexual</span
					>
					and probably
					<span
						class="bg-[linear-gradient(to_right,#5bcefa_0_20%,#f5a9b8_20%_40%,#fff_40%_60%,#f5a9b8_60%_80%,#5bcefa_80%)] bg-clip-text text-transparent"
					>
						transgender
					</span>
				</li>
			</ul>
		</section>
		<section>
			<p class="text-primary text-base">status</p>
			<USkeleton class="w-full h-22" v-if="!data" />
			<UCard v-else :ui="{ body: 'px-2! py-1.5!' }" variant="outline">
				<div class="flex flex-row gap-2">
					<UChip
						:ui="{
							base:
								data.discord_status === 'idle'
									? 'bg-(--ui-bg) ring-2 ring-(--ui-bg) aspect-square'
									: ' ring-2 ring-(--ui-bg) aspect-square',
						}"
						:color="chipColor"
						size="3xl"
						inset
						position="bottom-right"
						class="self-start mt-1"
					>
						<UAvatar
							size="2xl"
							loading="lazy"
							decoding="async"
							class="w-full max-w-12 max-h-12 aspect-square"
							:src="getAvatar(data.discord_user.avatar, config.public.discordId, 'webp')"
						/>
						<template #content>
							<!-- Solid crescent moon icon -->
							<UIcon
								v-if="data.discord_status === 'idle'"
								name="i-lucide-moon"
								class="text-warning [&>path]:fill-warning"
								mode="svg"
							/>
							<UIcon
								v-else-if="data.discord_status === 'dnd'"
								mode="svg"
								name="i-lucide-minus"
								class="[&_path]:stroke-3"
							></UIcon>
						</template>
					</UChip>
					<div class="flex gap-0 flex-col *:leading-none">
						<a
							href="https://discord.com/users/304043360963002370"
							class="text-lg leading-none text-primary hover:underline"
							target="_blank"
							ref="noopener noreferrer"
						>
							{{ data.discord_user.username }}
						</a>
						<p class="text-xs">
							<span class="text-xs" :class="STATUSES_TO_TEXT_COLOR[data.discord_status]">{{
								data.discord_status === "dnd" ? "do not disturb" : data.discord_status
							}}</span>
						</p>
						<p class="text-xs" v-if="data.activities.length">
							currently on {{ data.activities.map((a) => a.name).join(", ") }}
						</p>
						<a class="text-xs text-success" v-if="data.listening_to_spotify">
							listening to {{ data.spotify?.song }} by {{ data.spotify?.artist }}
						</a>
					</div>
				</div>
			</UCard>
		</section>
	</div>
</template>
