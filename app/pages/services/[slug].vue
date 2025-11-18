<script setup lang="ts">
import { services } from '~/assets/data'

const route = useRoute()

// Function to create a slug from a title
const createSlug = (title: string): string => {
	return title
		.toLowerCase()
		.replace(/[^\w\s-]/g, '')
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-')
		.trim()
}

// Find the service that matches the slug
const service = computed(() => {
	const slug = route.params.slug as string
	return services.find(s => createSlug(s.title) === slug)
})

// Handle 404 if service not found
if (!service.value) {
	throw createError({
		statusCode: 404,
		statusMessage: 'Service not found'
	})
}

// Set page metadata
useHead({
	title: `${service.value?.title} | Stained Fruit`,
	meta: [
		{
			name: 'description',
			content: service.value?.description.substring(0, 160) || ''
		}
	]
})
</script>

<template lang="pug">
div(v-if="service")
	section#hero(class="relative min-h-[60vh] lg:min-h-[80vh] flex items-center justify-center bg-gray-100 overflow-hidden")
		.hero-content(class="px-4 lg:px-16 py-20 lg:py-32 w-full max-w-7xl mx-auto flex flex-col gap-8")
			.breadcrumb(class="flex items-center gap-2 text-sm text-zinc-500")
				NuxtLink(to="/" class="hover:text-black transition-colors") Home
				span /
				NuxtLink(to="/#services" class="hover:text-black transition-colors") Services
				span /
				span(class="text-black") {{ service.title }}
			
			.heading(class="flex flex-col gap-4")
				p(class="text-brand-accent") Our Services
				h1(class="font-outfit text-4xl lg:text-6xl lg:font-medium tracking-tight capitalize") {{ service.title }}
				p(class="text-zinc-600 text-lg lg:text-xl max-w-3xl") {{ service.description.split('\n')[0] }}

	section#service-detail(class="py-20 lg:py-32")
		.service-container(class="px-4 lg:px-16 max-w-7xl mx-auto")
			.service-grid(class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16")
				.service-image(class="lg:sticky lg:top-40 h-fit")
					.photo(class="aspect-video overflow-hidden bg-gray-100 rounded-lg")
						NuxtImg(:src="service.image" :alt="service.title" class="w-full h-full object-cover object-center" sizes="sm:400px md:800px lg:1200px xl:1600px" quality="80" format="webp")
				
				.service-content(class="flex flex-col gap-8")
					.description(class="flex flex-col gap-6")
						p(class="text-zinc-500 whitespace-pre-line text-lg leading-relaxed") {{ service.description }}
					
					.cta(class="flex flex-col gap-4 pt-8 border-t border-zinc-200")
						p(class="text-zinc-600") Ready to get started?
						button(class="group bg-transparent hover:bg-black text-black hover:text-white border border-black hover:border-transparent px-6 py-3 rounded-xl flex items-center gap-2 pointer-events-auto w-fit transition-all duration-300" @click="navigateTo('/contact')")
							p(class="capitalize font-medium") Contact us
							svg-arrow(class="h-6 w-0 opacity-0 -translate-x-2 overflow-hidden transition-all duration-300 group-hover:w-6 group-hover:opacity-100 group-hover:translate-x-0")

	section#other-services(class="py-20 lg:py-32 bg-gray-50")
		.other-services-container(class="px-4 lg:px-16 max-w-7xl mx-auto")
			.heading(class="flex flex-col gap-4 mb-12")
				p(class="text-brand-accent") Explore More
				h2(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize") Other Services
			
			.services-grid(class="grid grid-cols-1 lg:grid-cols-3 gap-8")
				.service-card(v-for="(otherService, idx) in services.filter(s => createSlug(s.title) !== route.params.slug)" :key="idx" class="bg-white rounded-lg overflow-hidden ring-1 ring-gray-200 hover:ring-black transition-all duration-300 group cursor-pointer" @click="navigateTo(`/services/${createSlug(otherService.title)}`)")
					.photo(class="aspect-video overflow-hidden bg-gray-100")
						NuxtImg(:src="otherService.image" :alt="otherService.title" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300" sizes="sm:400px md:600px lg:800px" quality="70" format="webp")
					.card-content(class="p-6 flex flex-col gap-4")
						h3(class="font-outfit text-xl lg:text-2xl font-medium tracking-tight capitalize") {{ otherService.title }}
						p(class="text-zinc-500 line-clamp-3") {{ otherService.description.split('\n')[0] }}
						button(class="group text-left text-black hover:text-brand-accent flex items-center gap-2 w-fit transition-colors")
							span(class="capitalize font-medium") Learn more
							svg-arrow(class="h-5 w-0 opacity-0 -translate-x-2 overflow-hidden transition-all duration-300 group-hover:w-5 group-hover:opacity-100 group-hover:translate-x-0")
</template>