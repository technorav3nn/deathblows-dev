<!-- taken directly from https://oneko.dhrv.pw/docs#frameworks -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, shallowRef, watch, type PropType } from "vue";

type OnekoControls = {
	goTo(target: Element | string | { x: number; y: number }): Promise<boolean>;
	say(text: string, options?: { duration?: number }): void;
	sit(): void;
	follow(): void;
	pet(): void;
	dropTreat(x?: number, y?: number): void;
};
type OnekoInstance = OnekoControls & { update(options: object): void; destroy(): void };

const ONEKO_URL = "https://oneko.dhrv.pw/oneko.js";

const props = defineProps({
	skin: String,
	spriteSrc: String,
	scale: Number,
	opacity: Number,
	hueRotate: Number,
	rotationAmount: Number,
	speed: Number,
	followDistance: Number,
	animationSpeed: Number,
	idleThreshold: Number,
	freerunChance: Number,
	freerunDuration: Number,
	paused: { type: Boolean, default: undefined },
	followCursor: { type: Boolean, default: undefined },
	sleepEnabled: { type: Boolean, default: undefined },
	laserPointer: { type: Boolean, default: undefined },
	reducedMotion: String as PropType<"hide" | "rest">,
	bubbleEnabled: { type: Boolean, default: undefined },
	bubbleText: [String, Array] as PropType<string | string[]>,
	bubblePlacement: String as PropType<"auto" | "above" | "below">,
	bubbleScale: Number,
	bubbleChance: Number,
	bubbleDisplayFrames: Number,
	bubbleCooldown: Number,
	meow: { type: Boolean, default: undefined },
	volume: Number,
	soundBasePath: String,
	sounds: Object as PropType<Record<string, string | readonly string[]>>,
	zones: Array as PropType<object[]>,
	zoneAttractionChance: Number,
	zoneAttractionDuration: Number,
	persistPosition: { type: Boolean, default: undefined },
	storageKey: String,
	initialPos: Object as PropType<{ x: number; y: number }>,
	zIndex: Number,
	chase: String as PropType<"cursor" | "cat">,
	napWhileTyping: { type: Boolean, default: undefined },
	followFocus: { type: Boolean, default: undefined },
	perchOnHover: { type: Boolean, default: undefined },
	pettable: { type: Boolean, default: undefined },
	seasonal: { type: [Boolean, String], default: undefined },
	grabbable: { type: Boolean, default: undefined },
	treats: { type: Boolean, default: undefined },
	timeOfDay: { type: Boolean, default: undefined },
	affection: { type: Boolean, default: undefined },
});
const emit = defineEmits<{
	stateChange: [state: string];
	pet: [detail: { affection: number }];
	catchCursor: [];
	sleep: [];
	toss: [detail: { speed: number }];
	treat: [detail: { affection: number }];
}>();

const cat = shallowRef<OnekoInstance>();
let mounted = false;
const options = () => ({
	...props,
	onStateChange: (state: string) => emit("stateChange", state),
	onPet: (detail: { affection: number }) => emit("pet", detail),
	onCatchCursor: () => emit("catchCursor"),
	onSleep: () => emit("sleep"),
	onToss: (detail: { speed: number }) => emit("toss", detail),
	onTreat: (detail: { affection: number }) => emit("treat", detail),
});

defineExpose<OnekoControls>({
	goTo: (target) => cat.value?.goTo(target) ?? Promise.resolve(false),
	say: (text, options) => cat.value?.say(text, options),
	sit: () => cat.value?.sit(),
	follow: () => cat.value?.follow(),
	pet: () => cat.value?.pet(),
	dropTreat: (x, y) => cat.value?.dropTreat(x, y),
});

onMounted(async () => {
	mounted = true;
	const { createOneko } = await import(/* @vite-ignore */ ONEKO_URL);
	if (mounted) cat.value = createOneko(options());
});

watch(
	() => ({ ...props }),
	() => cat.value?.update(options())
);

onBeforeUnmount(() => {
	mounted = false;
	cat.value?.destroy();
});
</script>

<template></template>
