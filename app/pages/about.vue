<script setup lang="ts">
import { aboutApproach, aboutStats, aboutValues } from '~/assets/data'

const settings = useSettings()

useHead({
	title: () => `About - ${settings.value.siteName} | ${settings.value.ogSiteName}`,
	meta: [
		{	name: 'description',
			content: 'Learn about Strained Fruit, a creative design & marketing agency focused on creating bespoke and interactive web experiences for aspiring and established brands and enterprises.'
		},
	],
})
</script>

<template lang="pug">
div
	section#hero(class="relative min-h-[60vh] lg:min-h-[80vh] flex items-center bg-gray-100 overflow-hidden")
		.hero-content(class="px-4 lg:px-16 py-20 lg:py-32 flex flex-col gap-8")
			.breadcrumb(class="flex items-center gap-2 text-sm text-zinc-500")
				NuxtLink(to="/" class="hover:text-black transition-colors") Home
				span /
				span(class="text-black") About Us
			.heading(class="flex flex-col gap-4")
				h1(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize") Stained Fruit
				p(class="text-zinc-500 max-w-3xl") We're a creative design & marketing agency focused on creating bespoke and interactive web experiences for aspiring and established brands and enterprises.

	section#story(class="py-20 lg:py-32")
		.story-container(class="px-4 lg:px-16")
			.story-grid(class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16")
				.story-content(class="flex flex-col gap-8")
					.heading(class="flex flex-col gap-2")
						p(class="text-brand-accent") Our Story
						h2(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize") Who We Are
					p(class="text-zinc-500 leading-relaxed") Stained Fruit is a creative agency specializing in helping brands stand out in the digital landscape. Our multidisciplinary team combines design, strategy, and marketing expertise to create unique web experiences, compelling brand identities, and innovative campaigns for both startups and established businesses.
					p(class="text-zinc-500 leading-relaxed") We value close collaboration with every client, prioritizing open communication and a shared vision throughout the project. Our services span website and UI design, brand development, digital marketing, and content creation, all tailored to drive real results.
					p(class="text-zinc-500 leading-relaxed") What sets us apart is our dedication to creativity, forward-thinking solutions, and a relentless pursuit of excellence. We embrace new technologies and trends to ensure our clients stay ahead. At Stained Fruit, we don't just deliver creative services—we forge genuine partnerships for growth and success.
				.story-image
					.photo(class="aspect-[16/11] overflow-hidden bg-gray-100 rounded-lg")
						NuxtImg(src="/home-slider/6.webp" alt="Stained Fruit Team" class="w-full h-full object-cover object-center" sizes="sm:400px md:800px lg:1200px xl:1600px" quality="80" format="webp")

	section#values(class="lg:px-16")
		.values-container(class="px-8 lg:px-20 py-20 lg:py-32 bg-[#232323] lg:rounded-lg")
			.values-grid(class="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12")
				.value-item(v-for="value in aboutValues" :key="value.title" class="flex flex-col gap-4")
					h3(class="font-outfit text-xl lg:text-2xl font-medium text-white capitalize tracking-tight") {{ value.title }}
					p(class="text-zinc-400 leading-relaxed") {{ value.content }}

	section#approach(class="py-20 lg:py-32")
		.approach-container(class="px-4 lg:px-16 max-w-7xl mx-auto")
			.heading(class="flex flex-col gap-4 mb-16 text-center")
				p(class="text-brand-accent") How We Work
				h2(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize") Our Approach
				p(class="text-zinc-500 w-full lg:w-2/3 mx-auto") We follow a structured yet flexible process that ensures your vision comes to life while maintaining the highest quality standards.
			.approach-grid(class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16")
				.approach-item(v-for="step in aboutApproach" :key="step.step" class="flex flex-col gap-6 group")
					.number(class="text-6xl lg:text-8xl font-outfit font-light text-zinc-200 leading-none") {{ step.step }}
					.content(class="flex flex-col gap-4")
						h3(class="font-outfit text-2xl lg:text-3xl font-medium tracking-tight capitalize group-hover:text-brand-yellow duration-300") {{ step.title }}
						p(class="text-zinc-500 leading-relaxed") {{ step.content }}

	section#stats(class="py-20 lg:py-32 bg-gray-50")
		.stats-container(class="px-4 lg:px-16 max-w-7xl mx-auto")
			.stats-grid(class="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12")
				.stat-item(v-for="stat in aboutStats" :key="stat.label" class="flex flex-col gap-2 text-center")
					.number(class="font-outfit text-4xl lg:text-5xl font-medium") {{ stat.value }}
					.label(class="text-zinc-500 text-sm lg:text-base") {{ stat.label }}
</template>