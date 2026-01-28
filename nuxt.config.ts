// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },
	modules: [
		"@nuxt/fonts",
		"@nuxt/image",
		"@nuxtjs/tailwindcss",
		"nuxt-marquee",
	],
	tailwindcss: {
		viewer: false,
	},
	fonts: {
		defaults: {
			weights: [100, 200, 300, 400, 500, 600, 700, 8800, 900],
		},
	},
	runtimeConfig: {
		public: {
		  wixClientId: process.env.NUXT_PUBLIC_WIX_CLIENT_ID
		}
	},
	nitro: {
		preset: "vercel",
	},
})