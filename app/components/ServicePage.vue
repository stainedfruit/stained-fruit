<script setup lang="ts">
import type { Service } from '~/assets/data'

const props = defineProps<{ service: Service; hideDescription?: boolean }>()

const { $gsap } = useNuxtApp()

const overlayWrapper = ref<HTMLElement | null>(null)
let scrollTrigger: { scrollTrigger?: { kill: () => void } } | null = null

const isPhotography = computed(() => props.service.slug === 'photography-and-videography')

const description = computed(() => props.service.description.replace(/^[ \t]+/gm, '').trim())

onMounted(() => {
	if (!overlayWrapper.value) return

	scrollTrigger = $gsap.fromTo(
		overlayWrapper.value,
		{ '--overlay-opacity': 0.4 },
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
})

onBeforeUnmount(() => {
	scrollTrigger?.scrollTrigger?.kill()
})
</script>

<template lang="pug">
div
	section#hero(class="relative min-h-[80vh] flex items-end overflow-hidden isolate")
		.wrapper(
			ref="overlayWrapper"
			class="absolute inset-0 -z-10 after:content-[''] after:absolute after:inset-0 after:z-10 after:bg-black overflow-hidden [&:after]:opacity-[var(--overlay-opacity)]"
		)
			video(
				v-if="service.video"
				class="w-full h-full object-cover object-center"
				autoplay
				muted
				loop
				playsinline
				:poster="service.image"
			)
				source(:src="service.video" type="video/webm")
			NuxtImg(
				v-else
				:src="service.image"
				:alt="service.title"
				class="w-full h-full object-cover object-center"
				sizes="sm:400px lg:800px lg:1200px xl:1600px"
				quality="65"
			)
		.hero-content(class="px-4 lg:px-16 py-20 flex flex-col gap-8 text-white")
			.heading(class="flex flex-col gap-4")
				h1(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize") {{ service.title }}
				p(class="max-w-3xl") {{ description.split('\n')[0] }}

	section#service-detail(v-if="!hideDescription" class="py-20 lg:py-32")
		.service-container(class="px-4 lg:px-16 flex flex-col gap-16")
			.service-grid(class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16")
				p(class="text-zinc-500 whitespace-pre-line leading-relaxed") {{ description }}
			NuxtLink(
				v-if="isPhotography"
				to="/photography/packages"
				class="w-fit border-b border-black pb-2 uppercase tracking-[1px] text-xs hover:text-brand-yellow hover:border-brand-yellow duration-300"
			) view photography packages
</template>
