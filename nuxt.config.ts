// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: ["@nuxt/eslint", "@nuxt/ui", "@nuxt/content"],
	devtools: { enabled: false },
	app: {
		head: {
			htmlAttrs: {
				class: "mocha",
			},
		},
	},
	nitro: {},
	runtimeConfig: {
		public: {
			discordId: "304043360963002370",
		},
	},
	experimental: {
		typedPages: true,
		inlineRouteRules: true,
	},
	css: ["~/assets/css/main.css"],
	colorMode: {
		preference: "dark",
		fallback: "dark",
	},
	ui: {
		theme: {
			colors: ["primary", "secondary", "success", "info", "warning", "error", "red", "yellow", "pink"],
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
