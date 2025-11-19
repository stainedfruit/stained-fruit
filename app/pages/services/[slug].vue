<script setup lang="ts">
import { services } from '~/assets/data'
const { $gsap, $ScrollTrigger } = useNuxtApp() as any

const settings = useSettings()
const route = useRoute()
const overlayWrapper = ref<HTMLElement | null>(null)
let scrollTrigger: any = null

const createSlug = (title: string): string => {
	return title
		.toLowerCase()
		.replace(/[^\w\s-]/g, '')
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-')
		.trim()
}

const service = computed(() => {
	const slug = route.params.slug as string
	return services.find(s => createSlug(s.title) === slug)
})

if (!service.value) {
	throw createError({
		statusCode: 404,
		statusMessage: 'Service not found'
	})
}

useHead({
	title: () => `${service.value?.title} - ${settings.value.siteName} | ${settings.value.ogSiteName}`,
	meta: [
		{	name: 'description',
			content: service.value?.description.substring(0, 160) || ''
		},
	],
})

onMounted(() => {
	if (overlayWrapper.value) {
		scrollTrigger = $gsap.fromTo(overlayWrapper.value,
			{
				'--overlay-opacity': 0.4
			},
			{
				'--overlay-opacity': 1,
				scrollTrigger: {
					trigger: overlayWrapper.value,
					start: 'top top',
					end: 'bottom top',
					scrub: 1,
				}
			}
		)
	}
})

onBeforeUnmount(() => {
	if (scrollTrigger && scrollTrigger.scrollTrigger) {
		scrollTrigger.scrollTrigger.kill()
	}
})
</script>

<template lang="pug">
div(v-if="service")
	section#hero(class="relative min-h-[80vh] lg:min-h-[80vh] flex items-end overflow-hidden isolate")
		.wrapper(ref="overlayWrapper" class="absolute inset-0 -z-10 after:content-[''] after:absolute after:inset-0 after:z-10 after:bg-black overflow-hidden [&:after]:opacity-[var(--overlay-opacity)]")
			NuxtImg(:src="service.image" :alt="service.title" class="w-full h-full object-cover object-center" sizes="sm:400px lg:800px lg:1200px xl:1600px" quality="65")
		.hero-content(class="px-4 lg:px-16 py-20 lg:py-20 flex flex-col gap-8 text-white")
			//- .breadcrumb(class="flex items-center gap-2 text-sm")
				NuxtLink(to="/" class="hover:text-brand-yellow transition-colors") Home
				span /
				NuxtLink(to="/#services" class="hover:text-brand-yellow transition-colors") Services
				span /
				span {{ service.title }}
			.heading(class="flex flex-col gap-4")
				h1(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize") {{ service.title }}
				p(class="max-w-3xl") {{ service.description.split('\n')[0] }}

	section#service-detail(class="py-20 lg:py-32")
		.service-container(class="px-4 lg:px-16")
			.service-grid(class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16")
				.service-content(class="flex flex-col gap-8")
					.description(class="flex flex-col gap-6")
						p(class="text-zinc-500 whitespace-pre-line leading-relaxed") {{ service.description }}
				.service-image(class="lg:sticky lg:top-40 h-fit")
					//- .photo(class="aspect-video overflow-hidden bg-gray-100 rounded-lg")
						NuxtImg(:src="service.image" :alt="service.title" class="w-full h-full object-cover object-center" sizes="sm:400px md:800px lg:1200px xl:1600px" quality="80")
</template>