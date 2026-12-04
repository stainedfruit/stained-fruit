<script setup lang="ts">
import WebGLFluidEnhanced from 'webgl-fluid-enhanced'

const canvas = ref<HTMLElement | null>(null)
const heroImage = ref('')
let simulation: WebGLFluidEnhanced | null = null

const services = [
	{ label: 'Marketing', image: '/services/mark.webp', href: '/services/marketing-research-and-strategy' },
	{ label: 'Branding', image: '/services/branding.webp', href: '/services/branding' },
	{ label: 'Photography', image: '/services/videography-poster.webp', href: '/services/photography-and-videography' },
	{ label: 'Web Development', image: '/services/web-dev.webp', href: '/services/web-development-and-management' },
	{ label: 'AI Integration', image: '/services/ai.webp', href: '/services/ai' },
]

onMounted(() => {
	if (!canvas.value) return

	simulation = new WebGLFluidEnhanced(canvas.value)
	simulation.setConfig({
		transparent: true,
		colorPalette: ['#f1da68', '#f3e189', '#efd04c', '#f6e8a5', '#ecc64a'],
		densityDissipation: 1,
		velocityDissipation: 0,
		splatRadius: 0.06,
		pressure: 0.7,
		curl: 5,
	})
	simulation.start()
})

onBeforeUnmount(() => {
	simulation?.stop()
})
</script>

<template lang="pug">
div
	section#hero(
		ref="canvas"
		class="relative h-screen flex flex-col items-center justify-center gap-8 overflow-hidden [&>canvas]:transition-opacity [&>canvas]:duration-500"
		:class="{ '[&>canvas]:opacity-0': heroImage }"
	)
		.wrapper(
			class="absolute inset-0 -z-10 overflow-hidden after:content-[''] after:absolute after:inset-0 after:z-10 after:bg-black/20 after:transition-opacity after:duration-500"
			:class="{ 'after:opacity-0': !heroImage }"
		)
			NuxtImg(
				v-for="service in services"
				:key="service.image"
				:src="service.image"
				:alt="service.label"
				class="absolute inset-0 size-full object-cover object-center transition-opacity duration-500"
				:class="{ 'opacity-100': heroImage === service.image, 'opacity-0': heroImage !== service.image }"
				sizes="sm:400px md:800px lg:1280px"
				quality="65"
			)

		.buttons(class="absolute max-lg:w-full top-40 lg:top-16 lg:left-1/2 lg:-translate-x-1/2 z-10 flex flex-col lg:flex-row justify-center items-start flex-wrap gap-3 lg:gap-4 *:hover:text-white *:text-lg *:lg:text-[15px] px-4 lg:px-0 *:uppercase *:lg:capitalize *:font-outfit")
			button(
				v-for="service in services"
				:key="service.href"
				@click="navigateTo(service.href)"
				@mouseenter="heroImage = service.image"
				@mouseleave="heroImage = ''"
			)
				p {{ service.label }}

		.content(:class="['absolute inset-0 z-10 flex flex-col items-center justify-end py-20 gap-8 px-4 pointer-events-none transition-colors duration-500', { 'text-white': heroImage }]")
			h1(class="font-outfit text-2xl lg:text-4xl leading-snug tracking-tighter text-center font-extralight lowercase") The Leading Creative Design, Photography #[br] & Marketing Growth Agency
</template>
