// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },

	modules: [
		'@nuxt/fonts',
		'@nuxt/image',
		'@nuxtjs/tailwindcss',
		'nitro-cloudflare-dev'
	],

	tailwindcss: {
		viewer: false,
	},

	fonts: {
		defaults: {
			weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
		},
	},

	nitro: {
		preset: 'cloudflare_module',

		cloudflare: {
			deployConfig: true,
			nodeCompat: true
		}
	},

	routeRules: {
		'/services/photography-and-videography': {
			redirect: { to: '/studio', statusCode: 301 }
		},
	}
})
