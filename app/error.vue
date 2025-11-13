<script setup lang="ts">
import type { NuxtError } from '#app'
const { $lenis } = useNuxtApp() as any
const settings = useSettings()

const props = defineProps({
  error: Object as () => NuxtError
})

const handleError = () => clearError({ redirect: '/' })

useHead({
	title: () => `${props.error?.statusCode} - ${props.error?.statusMessage} - ${settings.value.siteName} | ${settings.value.ogSiteName}`,
})

useSeoMeta({
	title: () => `${props.error?.statusCode} - ${props.error?.statusMessage} - ${settings.value.siteName} | ${settings.value.ogSiteName}`,
	ogTitle: () => `${props.error?.statusCode} - ${props.error?.statusMessage} - ${settings.value.siteName} | ${settings.value.ogSiteName}`,
	description: () => settings.value.siteDescription,
	ogDescription: () => settings.value.siteDescription,
	ogType: 'website',
	ogImage: 'https://res.cloudinary.com/dyr6sb7gn/image/upload/v1760099718/Stained%20Fruit/og.png',
	ogSiteName: () => `${props.error?.statusCode} - ${props.error?.statusMessage} - ${settings.value.siteName} | ${settings.value.ogSiteName}`,
	ogUrl: () => settings.value.siteUrl,
	twitterCard: 'summary',
	twitterTitle: () => `${props.error?.statusCode} - ${props.error?.statusMessage} - ${settings.value.siteName} | ${settings.value.ogSiteName}`,
	twitterImage: 'https://res.cloudinary.com/dyr6sb7gn/image/upload/v1760099718/Stained%20Fruit/og.png',
	twitterDescription: () => settings.value.siteDescription,
})

const show = ref(false)

const toggleShow = () => {
	show.value = !show.value

	if(show.value) {
		$lenis.stop()
	} else {
		$lenis.start()
	}
}
</script>

<template lang="pug">
.body-outlet(class="flex flex-col min-h-screen")
	app-header(@toggle-show="toggleShow" :show="show")
	Navigation(:show="show" @toggle-show="toggleShow")
	main(class="grow")
		section#error(class="py-60 lg:h-screen flex items-center justify-center bg-gray-50")
			.container(class="flex flex-col gap-8 text-center")
				div(class="flex flex-col gap-4")
					h1(class="text-3xl md:text-7xl leading-tight tracking-tight font-outfit capitalize") #[span(class="text-brand-yellow") {{ props.error?.statusCode }}] {{props.error?.statusMessage && '-'}} {{ props.error?.statusMessage }}
					p(class="text-zinc-500") The page you are looking for does not exist.
				button(class="group bg-transparent hover:bg-black text-black hover:text-white border-2 border-black hover:border-transparent px-6 py-2 rounded-xl flex items-center gap-2 pointer-events-auto w-fit mx-auto transition-all duration-300" @click="handleError")
					p(class="capitalize") Back to Home
					svg-arrow(class="h-6 w-0 opacity-0 -translate-x-2 overflow-hidden transition-all duration-300 group-hover:w-6 group-hover:opacity-100 group-hover:translate-x-0")
	app-footer
</template>