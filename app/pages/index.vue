<script setup lang="ts">
import WebGLFluidEnhanced from 'webgl-fluid-enhanced'

const nuxtApp = useNuxtApp()

const canvas = ref<HTMLElement | null>(null)
const headline = ref<HTMLElement | null>(null)
const filterDefs = ref<SVGSVGElement | null>(null)
const heroImage = ref('')
let simulation: WebGLFluidEnhanced | null = null
let headlineAnimation: HeadlineAnimation | null = null
let isUnmounted = false

interface HeroService {
	label: string
	image: string
	video?: string
	href: string
}

const services: HeroService[] = [
	{ label: 'Marketing', image: '/services/mark.webp', href: '/services/marketing-research-and-strategy' },
	{ label: 'Branding', image: '/services/branding.webp', href: '/services/branding' },
	{ label: 'Web Development', image: '/services/web-dev.webp', href: '/services/web-development-and-management' },
	{ label: 'AI Automation', image: '/services/ai.webp', href: '/services/ai' },
	{ label: 'Studio', image: '/services/videography-poster.webp', video: '/services/videography.webm', href: '/studio' },
]

onMounted(() => {
	document.fonts.ready.then(() => {
		if (isUnmounted || !headline.value || !filterDefs.value) return

		headline.value.classList.remove('opacity-0')
		headlineAnimation = animateHeadline(headline.value, filterDefs.value, {
			gsap: nuxtApp.$gsap,
			SplitText: nuxtApp.$SplitText,
		})
	})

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
	isUnmounted = true
	headlineAnimation?.destroy()
	simulation?.stop()
})
</script>

<template lang="pug">
div
	svg(ref="filterDefs" aria-hidden="true" class="pointer-events-none absolute h-0 w-0 overflow-hidden")
	section#hero(
		ref="canvas"
		class="relative h-screen flex flex-col items-center justify-center gap-8 overflow-hidden [&>canvas]:transition-opacity [&>canvas]:duration-500"
		:class="{ '[&>canvas]:opacity-0': heroImage }"
	)
		.wrapper(
			class="absolute inset-0 -z-10 overflow-hidden after:content-[''] after:absolute after:inset-0 after:z-10 after:bg-black/20 after:transition-opacity after:duration-500"
			:class="{ 'after:opacity-0': !heroImage }"
		)
			template(v-for="service in services" :key="service.image")
				video(
					v-if="service.video"
					:src="service.video"
					:poster="service.image"
					class="absolute inset-0 size-full object-cover object-center transition-opacity duration-500"
					:class="{ 'opacity-100': heroImage === service.image, 'opacity-0': heroImage !== service.image }"
					autoplay
					muted
					loop
					playsinline
				)
				NuxtImg(
					v-else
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
			h1(ref="headline" class="font-outfit text-2xl lg:text-4xl leading-snug tracking-tighter text-center font-extralight lowercase opacity-0") The Leading Creative Design, Photography #[br] & Marketing Growth Agency
</template>
