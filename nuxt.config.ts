// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: ["@nuxt/eslint", "@nuxt/ui"],
	devtools: { enabled: false },
	app: {
		head: {
			htmlAttrs: {
				class: "mocha",
			},
		},
	},
	css: ["~/assets/css/main.css"],
	colorMode: {
		preference: "dark",
		fallback: "dark",
	},
	ui: {
		theme: {
			colors: ["ct-primary", "ct-mauve", "ct-blue", "ct-green", "ct-sapphire", "ct-yellow", "ct-red", "ct-neutral"],
		},
	},
	routeRules: {
		"/": { prerender: true },
	},
	compatibilityDate: "2026-06-30",
	hooks: {
		"prepare:types"({ tsConfig, serverTsConfig, sharedTsConfig, nodeTsConfig }) {
			for (const config of [tsConfig, serverTsConfig, sharedTsConfig, nodeTsConfig]) {
				Object.assign(config, {
					contentMappers: [{ package: "@vue/content-mapper", extensions: [".vue"], options: { target: 3.5 } }],
				});
			}
		},
	},
	eslint: {
		config: {
			stylistic: false,
		},
	},
});
