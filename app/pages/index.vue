<script setup lang="ts">
import WebGLFluidEnhanced from 'webgl-fluid-enhanced'
import { accordion, reviews } from '~/assets/data'
const { $gsap } = useNuxtApp() as any

const canvas = ref<HTMLCanvasElement | null>(null)
const cardsRows = ref<HTMLElement[]>([])

let simulation: any = null

const accordion_idx = ref(0)

const toggleAcc = (index: any) => {
	accordion_idx.value = accordion_idx.value === index ? null : index
}
const isOpen = (index: any) => accordion_idx.value === index

onMounted(() => {
	simulation = new WebGLFluidEnhanced(canvas.value as HTMLElement)
	simulation.setConfig({
		transparent: true,
		colorPalette: ['#f1da68', '#f3e189', '#efd04c', '#f6e8a5', '#ecc64a'],
		densityDissipation: 1,
		velocityDissipation: 0,
		pressure: 0.7,
		curl: 5,
	})
	simulation.start()

	cardsRows.value.forEach((row, idx) => {
		if (idx % 2 === 0) {
			$gsap.to(row, {
				x: -200,
				scrollTrigger: {
					trigger: '#billboard',
					start: 'top bottom',
					end: 'bottom top',
					scrub: 1,
				}
			})
		} else {
			$gsap.to(row, {
				x: 200,
				scrollTrigger: {
					trigger: '#billboard',
					start: 'top bottom',
					end: 'bottom top',
					scrub: 1,
				}
			})
		}
	})
})

onBeforeUnmount(() => {
	if (simulation) simulation.stop()
})
</script>

<template lang="pug">
section#hero(ref="canvas" class="relative h-screen bg-gray-100 flex flex-col items-center justify-center gap-8 overflow-hidden")
	//- .quote(class="absolute z-10 bottom-0 left-0 w-full py-2 backdrop-blur-sm pointer-events-none")
		NuxtMarquee(:autofill="true" direction="right" :speed="10")
			p(v-for="i in 3" :key="i" class="me-[400px] text-4xl h-11") Driving businesses into market leaders
	.content(class="absolute inset-0 z-10 flex flex-col items-center justify-center gap-8 px-4 pointer-events-none")
		h1(class="text-3xl lg:text-7xl leading-snug tracking-tighter text-center font-light") The Leading #[span(class="font-black animated-gradient") Creative Design #[br] & Marketing] Growth Agency
		p(class="w-full lg:w-1/2 mx-auto text-center") We're Stained Fruit, a #[span(class="font-bold") creative design & marketing agency] focused on creating bespoke and interactive web experiences for aspiring and established brands and enterprises.
		button(class="group bg-transparent hover:bg-black text-black hover:text-white border-2 border-black hover:border-transparent px-6 py-2 rounded-full flex items-center gap-2 pointer-events-auto w-fit transition-all duration-300")
			p(class="font-medium") Contact us
			svg-arrow(class="h-6 w-0 opacity-0 -translate-x-2 overflow-hidden transition-all duration-300 group-hover:w-6 group-hover:opacity-100 group-hover:translate-x-0")

section#about(class="py-20 lg:py-32")

section#billboard(class="h-screen overflow-hidden flex items-center justify-center")
	.billboard-container(class="flex flex-col gap-8 rotate-12")
		.cards(v-for="(card, idx) in 5" :key="idx" :ref="el => { if (el) cardsRows[idx] = el }" class="flex gap-8")
			.card(v-for="(card, cardIdx) in 5" :key="cardIdx" class="bg-zinc-100 aspect-video w-96 shrink-0 relative overflow-hidden")
				NuxtImg(:src="`/home-slider/${ (idx * 5 + cardIdx) % 7 + 1 }.jpg`" :alt="`Card ${cardIdx + 1}`" class="w-full h-full object-cover object-center pointer-events-none")
			

section#reviews(class="py-20 lg:py-32")
	.reviews-container(class="flex flex-col gap-12 px-4 lg:px-16")
		.heading(class="flex flex-col gap-4 text-center")
			p(class="text-brand-accent uppercase text-sm") trusted by founders
			h2(class="text-4xl lg:text-5xl font-bold tracking-tight capitalize") Real brands. Real results
			p(class="text-zinc-500 w-full lg:w-1/2 mx-auto") We work with some of the most exciting brands to turn marketing into momentum. From creative production to lifecycle growth, explore how we help teams scale smarter, faster, and more profitably.
		.testimonials-grid(class="grid grid-cols-1 lg:grid-cols-3 gap-10")
			.testimonial(v-for="(review, idx) in reviews" :key="idx" class="bg-gray-50 ring-1 ring-gray-200 p-8 flex flex-col gap-6 duration-300")
				p(class="text-zinc-800") "{{ review.content }}"
				.author(class="flex items-center gap-2")
					NuxtImg(src="https://i.pravatar.cc/300" :alt="review.author" class="size-14 rounded-full")
					.author-name(class="flex flex-col")
						p(class="font-bold") {{ review.author }}
						p(class="text-sm text-zinc-400") {{ review.position }} at {{ review.company }}

section#faq(class="py-8 lg:py-24")
	.faq-container(class="px-4 lg:px-16")
		.faq-grid(class="grid grid-cols-1 lg:grid-cols-3 gap-8")
			.heading(class="flex flex-col gap-4")
				p(class="text-brand-accent uppercase text-sm") FAQs
				h2(class="text-4xl lg:text-4xl font-bold tracking-tight capitalize") Frequently asked #[span(class="relative isolate after:content-[''] after:absolute after:bottom-2 after:-z-10 after:left-0 after:w-full after:h-[6px] after:bg-brand-accent") questions]
				p(class="text-zinc-500") Everything you need to know about Stained Fruit
			.accordion(class="lg:col-span-2")
				.accordion-item(v-for="(item, idx) in accordion" :key="idx" class="font-light first:border-none/ border-t/ border-neutral-200/")
					.accordion-header(class="py-6 px-2 lg:px-6 flex items-center cursor-pointer hover:bg-neutral-100 transition-all duration-300" @click="toggleAcc(idx)")
						h3(class="capitalize text-xl transition-all duration-300") {{ item.title }}
						div(class="ms-auto shrink-0 w-6 h-6 flex items-center justify-center origin-center duration-300" :class="{ 'rotate-45': isOpen(idx) }")
							svg-plus(class="size-20 fill-black")
					.accordion-content(class="overflow-hidden transition-all duration-300 ease-in-out" :class="{ 'max-h-0 pb-0': !isOpen(idx), 'max-h-96 py-6': isOpen(idx) }")
						.accordion-inner(class="px-2 lg:px-6")
							p(class="capitalize text-neutral-500 whitespace-pre-line leading-relaxed") {{ item.content }}
</template>