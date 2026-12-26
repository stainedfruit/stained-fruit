<script setup lang="ts">
import { teamMembers } from '~/assets/data'

const settings = useSettings()
const nuxtApp = useNuxtApp()

const root = ref<HTMLElement | null>(null)
const headline = ref<HTMLElement | null>(null)
const intro = ref<HTMLElement | null>(null)
const filterDefs = ref<SVGSVGElement | null>(null)
let pageAnimation: ReturnType<typeof animateAboutPage> | null = null

onMounted(() => {
	if (!root.value) return

	pageAnimation = animateAboutPage(root.value, {
		gsap: nuxtApp.$gsap,
		SplitText: nuxtApp.$SplitText,
		headline: headline.value,
		intro: intro.value,
		filterDefs: filterDefs.value,
		fontsReady: document.fonts.ready,
	})
})

onBeforeUnmount(() => {
	pageAnimation?.destroy()
})

useHead({
	title: () => `Meet the Team - ${settings.value.siteName} | ${settings.value.ogSiteName}`,
	meta: [
		{
			name: 'description',
			content: "Meet Terrick and Donald, the co-founders behind Stained Fruit: strategic growth and creative vision brought together to help brands be understood, remembered and chosen."
		},
	],
})
</script>

<template lang="pug">
div(ref="root")
	svg(ref="filterDefs" aria-hidden="true" class="pointer-events-none absolute h-0 w-0 overflow-hidden")
	section#hero(class="relative pt-40 pb-0 lg:pt-40 lg:pb-0 flex items-center overflow-hidden")
		.hero-bg(data-hero-bg class="absolute inset-0 -z-10 bg-gray-100 [clip-path:inset(0_0_100%_0)]")
		.hero-content(class="relative px-4 lg:px-16 py-20 lg:py-32 flex flex-col gap-8")
			.heading(class="flex flex-col gap-4")
				h1(ref="headline" class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight opacity-0") Meet the Team
				p(ref="intro" class="text-zinc-500 max-w-3xl opacity-0") Stained Fruit is built on two strengths: strategic growth and creative vision. One of us makes sure your brand reaches the right people and moves your business forward; the other brings your story to life through the lens.

	section#team(class="py-20 lg:py-32")
		.team-container(class="px-4 lg:px-16")
			TeamSlider(:members="teamMembers" data-reveal)

	section#cta(class="mb-20" data-reveal)
		.cta-container(class="px-4 lg:px-16")
			div(class="bg-brand-black p-8 py-16 lg:py-20 flex flex-col items-center justify-center text-center gap-6")
				h2(data-reveal-item class="font-outfit text-2xl lg:text-3xl font-medium text-white") Let's create something worth remembering.
				p(data-reveal-item class="text-zinc-400 max-w-2xl") Whether you're planning a celebration or growing a business, we'd love to hear your story.
				.cta-links(data-reveal-item class="flex flex-col sm:flex-row items-center gap-4 pt-2")
					NuxtLink(to="/contact" class="bg-white text-brand-black px-8 py-3 font-medium hover:bg-brand-accent transition-colors duration-300") Book a free 20-minute strategy call
</template>
