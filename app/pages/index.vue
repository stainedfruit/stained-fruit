<script setup lang="ts">
import WebGLFluidEnhanced from 'webgl-fluid-enhanced'
import { accordion, reviews, services } from '~/assets/data'
const { $gsap } = useNuxtApp() as any

const canvas = ref<HTMLCanvasElement | null>(null)
const cardsRows = ref<HTMLElement[]>([])

let simulation: any = null

// accordion

const accordion_idx = ref(0)

const toggleAcc = (index: any) => {
	accordion_idx.value = accordion_idx.value === index ? null : index
}
const isOpen = (index: any) => accordion_idx.value === index

// Hero Image

const heroImage = ref('')

const setHeroImage = (image: string) => {
	heroImage.value = image
}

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
div
	section#hero(ref="canvas" :class="['relative h-screen flex flex-col items-center justify-center gap-8 overflow-hidden', {'bg-gray-100': !heroImage }]")
		.wrapper(v-if="heroImage" class="absolute inset-0 -z-10 after:content-[''] after:absolute after:inset-0 after:z-10 after:bg-black/20 overflow-hidden")
			NuxtImg(:src="heroImage" alt="Hero" class="w-full h-full object-cover object-center transition-opacity duration-500" sizes="sm:400px md:800px lg:1280px" quality="65")
		.buttons(class="absolute max-lg:w-full top-40 lg:top-16 lg:left-1/2 lg:-translate-x-1/2 z-10 lg:z-[51] flex flex-col lg:flex-row justify-center items-start flex-wrap gap-3 lg:gap-4 *:hover:text-white *:text-lg *:lg:text-base px-4 lg:px-0 *:uppercase *:lg:capitalize *:font-medium")
			button(@click="navigateTo('/services/marketing-research-and-strategy')" @mouseenter="setHeroImage('/services/mark.jpg')" @mouseleave="setHeroImage('')")
				p Marketing
			button(@click="navigateTo('/services/branding')" @mouseenter="setHeroImage('/services/branding.jpg')" @mouseleave="setHeroImage('')")
				p Branding
			button(@click="navigateTo('/services/photography-and-videography')" @mouseenter="setHeroImage('/services/videography.gif')" @mouseleave="setHeroImage('')")
				p Photography
			button(@click="navigateTo('/services/web-development-and-management')" @mouseenter="setHeroImage('/services/web-dev.jpg')" @mouseleave="setHeroImage('')")
				p Web Development
			button(@click="navigateTo('/services/ai')" @mouseenter="setHeroImage('/services/ai.jpg')" @mouseleave="setHeroImage('')")
				p AI Integration
		//- .quote(class="absolute z-10 bottom-0 left-0 w-full py-2 backdrop-blur-sm pointer-events-none")
			NuxtMarquee(:autofill="true" direction="right" :speed="10")
				p(v-for="i in 3" :key="i" class="me-[400px] font-outfit font-light text-2xl h-11") Driving businesses into market leaders
		.content(:class="['absolute inset-0 z-10 flex flex-col items-center justify-end py-20 gap-8 px-4 pointer-events-none', {'text-white': heroImage}]")
			h1(class="font-outfit text-2xl lg:text-5xl leading-snug tracking-tighter text-center font-extralight lowercase") The Leading #[span(class="font-bold animated-gradient") Creative Design, Photography #[br] & Marketing] Growth Agency
			//- p(:class="['w-full lg:w-1/2 mx-auto text-center text-sm lg:text-base', {'text-zinc-600': !heroImage, 'text-white': heroImage}]") Empowering brands and businesses as a #[span(:class="['font-medium', {'text-black': !heroImage, 'text-white': heroImage}]") leading creative design, photography, and marketing growth agency], crafting custom digital and interactive experiences.
			//- button(class="group bg-transparent hover:bg-black text-black hover:text-white border border-black hover:border-transparent px-6 py-2 rounded-xl flex items-center gap-2 pointer-events-auto w-fit transition-all duration-300" @click="navigateTo('/contact')")
				p(class="capitalize") Contact us
				svg-arrow(class="h-6 w-0 opacity-0 -translate-x-2 overflow-hidden transition-all duration-300 group-hover:w-6 group-hover:opacity-100 group-hover:translate-x-0")

	//- section#about(class="py-20 lg:py-32")
		.about-container(class="px-4 lg:px-16")
			.about-grid(class="grid grid-cols-1 lg:grid-cols-2 gap-8")
				.about-content(class="flex flex-col gap-8")
					.heading(class="flex flex-col gap-2")
						p(class="text-brand-accent") Our Agency
						h2(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize") Stained Fruit
					p(class="text-zinc-500") Stained Fruit is a creative agency specializing in helping brands stand out in the digital landscape. Our multidisciplinary team combines design, strategy, and marketing expertise to create unique web experiences, compelling brand identities, and innovative campaigns for both startups and established businesses. #[br] #[br] We value close collaboration with every client, prioritizing open communication and a shared vision throughout the project. Our services span website and UI design, brand development, digital marketing, and content creation, all tailored to drive real results. #[br] #[br] What sets us apart is our dedication to creativity, forward-thinking solutions, and a relentless pursuit of excellence. We embrace new technologies and trends to ensure our clients stay ahead. At Stained Fruit, we don’t just deliver creative services—we forge genuine partnerships for growth and success.
	
	//- section#title-card(class="lg:px-16")
		.card-container(class="px-8 lg:px-20 py-20 lg:py-32 bg-[#232323] lg:rounded-lg flex items-center justify-center")
			.heading(class="flex flex-col gap-4 text-center")
				p(class="text-brand-accent") What we do best
				h2(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize text-white") Our Services
				p(class="text-zinc-400 w-full lg:w-1/2 mx-auto") Explore our comprehensive range of services—spanning marketing research, branding, creative content production, and web development—designed to elevate your brand and drive business growth.

	//- section#services(class="py-20 lg:py-32")
		.services-container(class="px-4 lg:px-16 flex flex-col gap-32 lg:gap-40")
			div(class="flex flex-col gap-24 lg:gap-40")
				.services-grid(v-for="(service, idx) in services" :key="idx" class="grid grid-cols-1 lg:grid-cols-2 gap-8")
					.services-heading(class="flex flex-col gap-8")
						.heading(class="flex flex-col gap-2 lg:sticky top-40")
							h2(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize") {{ service.title }}
					.services-content(class="flex flex-col gap-8")
						.photo(class="aspect-video overflow-hidden bg-gray-100 rounded-lg")
							NuxtImg(:src="service.image" :alt="service.title" class="w-full h-full object-cover object-center" sizes="sm:400px md:800px lg:1200px xl:1600px" quality="65")
						p(class="text-zinc-500 whitespace-pre-line") {{ service.description }}
						button(class="group bg-transparent hover:bg-black text-zinc-600 hover:text-white border border-zinc-500 hover:border-transparent px-6 py-2 rounded-xl flex items-center gap-2 pointer-events-auto w-fit transition-all duration-300" @click="navigateTo(service.button.path)")
							p(class="capitalize") {{ service.button.title }}
							svg-arrow(class="h-6 w-0 opacity-0 -translate-x-2 overflow-hidden transition-all duration-300 group-hover:w-6 group-hover:opacity-100 group-hover:translate-x-0")
				.others-grid(class="grid grid-cols-1 lg:grid-cols-2 gap-8")
					.services-heading(class="flex flex-col gap-8")
						.heading(class="flex flex-col gap-2 lg:sticky top-40")
							h2(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize") Other Services
					.services-content(class="flex flex-col gap-8")
						.photo(class="aspect-video overflow-hidden bg-gray-100 rounded-lg")
							NuxtImg(src="/services/automation.jpg" alt="AI Automation" class="w-full h-full object-cover object-center" sizes="sm:400px md:800px lg:1200px xl:1600px" quality="65" format="webp")
						ul(class="flex flex-col gap-2 *:py-4 *:px-4 text-xl lg:text-3xl font-outfit tracking-tight capitalize *:border-b *:border-zinc-200")
							li AI Automation
							li Email Marketing
							li Content Creation
							li Digital Analytics

	//- section#billboard(class="h-[60vh] lg:h-screen overflow-hidden flex items-center justify-center")
		.billboard-container(class="flex flex-col gap-6 lg:gap-8 rotate-12")
			.cards(v-for="(card, idx) in 5" :key="idx" :ref="el => { if (el) cardsRows[idx] = el }" class="flex gap-6 lg:gap-8")
				.card(v-for="(card, cardIdx) in 5" :key="cardIdx" class="bg-zinc-100 rounded-lg aspect-video w-48 lg:w-96 shrink-0 relative overflow-hidden")
					NuxtImg(:src="`/home-slider/${ (idx * 5 + cardIdx) % 7 + 1 }.jpg`" :alt="`Card ${cardIdx + 1}`" class="w-full h-full object-cover object-center pointer-events-none")
				

	//- section#reviews(class="py-20 lg:py-32")
		.reviews-container(class="flex flex-col gap-12 px-4 lg:px-16")
			.heading(class="flex flex-col gap-4 text-center")
				p(class="text-brand-accent") Trusted by Founders
				h2(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize") Real brands. Real results
				p(class="text-zinc-500 w-full lg:w-1/2 mx-auto") We work with some of the most exciting brands to turn marketing into momentum. From creative production to lifecycle growth, explore how we help teams scale smarter, faster, and more profitably.
			.testimonials-grid(class="grid grid-cols-1 lg:grid-cols-3 gap-10")
				.testimonial(v-for="(review, idx) in reviews" :key="idx" class="bg-gray-50 ring-1 ring-gray-200 p-8 flex flex-col gap-10 duration-300")
					p(class="text-zinc-800") "{{ review.content }}"
					.author
						.author-name(class="flex flex-col gap-1")
							p(class="font-medium") {{ review.author }}
							p(class="text-sm text-zinc-400") {{ review.position }} at {{ review.company }}

	//- section#notice(class="lg:px-16")
		.notice-container(class="px-8 lg:px-20 py-20 lg:py-28 bg-[#232323] lg:rounded-lg flex items-center")
			h2(class="font-outfit text-3xl lg:text-5xl lg:font-light leading-snug lg:leading-[70px] tracking-tight capitalize text-white") A Balance of Finance #[br] and Creative to Drive #[br] Performance#[span(class="font-bold text-brand-yellow") .]
			

	//- section#faq(class="py-8 lg:py-24")
		.faq-container(class="px-4 lg:px-16")
			.faq-grid(class="grid grid-cols-1 lg:grid-cols-3 gap-8")
				.heading(class="flex flex-col gap-4")
					p(class="text-brand-accent") Our Services
					h2(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize") Frequently asked questions
					p(class="text-zinc-500") Everything you need to know about Stained Fruit.
				.accordion(class="lg:col-span-2")
					.accordion-item(v-for="(item, idx) in accordion" :key="idx" class="font-light")
						.accordion-header(class="py-6 px-2 lg:px-6 flex items-center cursor-pointer hover:bg-neutral-100 transition-all duration-300" @click="toggleAcc(idx)")
							h3(class="capitalize text-lg lg:text-xl transition-all duration-300 max-lg:w-[90%]") {{ item.title }}
							div(class="ms-auto shrink-0 w-6 h-6 flex items-center justify-center origin-center duration-300" :class="{ 'rotate-45': isOpen(idx) }")
								svg-plus(class="size-20 fill-black")
						.accordion-content(class="overflow-hidden transition-all duration-300 ease-in-out" :class="{ 'max-h-0 pb-0': !isOpen(idx), 'max-h-96 py-6': isOpen(idx) }")
							.accordion-inner(class="px-2 lg:px-6")
								p(class="capitalize text-zinc-600 lg:text-neutral-500 whitespace-pre-line leading-relaxed") {{ item.content }}
</template>