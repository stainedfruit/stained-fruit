<script setup lang="ts">
useHead({
	title: 'About Us | Stained Fruit',
	meta: [
		{
			name: 'description',
			content: 'Learn about Stained Fruit, a creative design & marketing agency focused on creating bespoke and interactive web experiences for aspiring and established brands.'
		}
	]
})
</script>

<template lang="pug">
div
	section#hero(class="relative min-h-[60vh] lg:min-h-[80vh] flex items-center justify-center bg-gray-100 overflow-hidden")
		.hero-content(class="px-4 lg:px-16 py-20 lg:py-32 w-full max-w-7xl mx-auto flex flex-col gap-8")
			.breadcrumb(class="flex items-center gap-2 text-sm text-zinc-500")
				NuxtLink(to="/" class="hover:text-black transition-colors") Home
				span /
				span(class="text-black") About Us
			
			.heading(class="flex flex-col gap-4")
				p(class="text-brand-accent") Our Agency
				h1(class="font-outfit text-4xl lg:text-6xl lg:font-medium tracking-tight capitalize") About Stained Fruit
				p(class="text-zinc-600 text-lg lg:text-xl max-w-3xl") We're a creative design & marketing agency focused on creating bespoke and interactive web experiences for aspiring and established brands and enterprises.

	section#story(class="py-20 lg:py-32")
		.story-container(class="px-4 lg:px-16 max-w-7xl mx-auto")
			.story-grid(class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16")
				.story-content(class="flex flex-col gap-8")
					.heading(class="flex flex-col gap-2")
						p(class="text-brand-accent") Our Story
						h2(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize") Who We Are
					p(class="text-zinc-500 leading-relaxed") Stained Fruit is a creative agency specializing in helping brands stand out in the digital landscape. Our multidisciplinary team combines design, strategy, and marketing expertise to create unique web experiences, compelling brand identities, and innovative campaigns for both startups and established businesses.
					p(class="text-zinc-500 leading-relaxed") We value close collaboration with every client, prioritizing open communication and a shared vision throughout the project. Our services span website and UI design, brand development, digital marketing, and content creation, all tailored to drive real results.
					p(class="text-zinc-500 leading-relaxed") What sets us apart is our dedication to creativity, forward-thinking solutions, and a relentless pursuit of excellence. We embrace new technologies and trends to ensure our clients stay ahead. At Stained Fruit, we don't just deliver creative services—we forge genuine partnerships for growth and success.
				
				.story-image(class="lg:sticky lg:top-40 h-fit")
					.photo(class="aspect-video overflow-hidden bg-gray-100 rounded-lg")
						NuxtImg(src="/home-slider/1.jpg" alt="Stained Fruit Team" class="w-full h-full object-cover object-center" sizes="sm:400px md:800px lg:1200px xl:1600px" quality="80" format="webp")

	section#values(class="lg:px-16")
		.values-container(class="px-8 lg:px-20 py-20 lg:py-32 bg-[#232323] lg:rounded-lg")
			.heading(class="flex flex-col gap-4 text-center mb-16")
				p(class="text-brand-accent") What Drives Us
				h2(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize text-white") Our Values
			
			.values-grid(class="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12")
				.value-item(class="flex flex-col gap-4")
					h3(class="font-outfit text-xl lg:text-2xl font-medium text-white capitalize") Creativity First
					p(class="text-zinc-400 leading-relaxed") We believe in pushing boundaries and exploring new creative territories. Every project is an opportunity to innovate and create something truly exceptional that resonates with audiences.
				
				.value-item(class="flex flex-col gap-4")
					h3(class="font-outfit text-xl lg:text-2xl font-medium text-white capitalize") Client Partnership
					p(class="text-zinc-400 leading-relaxed") Your success is our success. We work as an extension of your team, building lasting relationships based on trust, transparency, and shared commitment to achieving your goals.
				
				.value-item(class="flex flex-col gap-4")
					h3(class="font-outfit text-xl lg:text-2xl font-medium text-white capitalize") Excellence Always
					p(class="text-zinc-400 leading-relaxed") We hold ourselves to the highest standards in every aspect of our work. From initial concept to final delivery, we're committed to excellence and continuous improvement.

	section#approach(class="py-20 lg:py-32")
		.approach-container(class="px-4 lg:px-16 max-w-7xl mx-auto")
			.heading(class="flex flex-col gap-4 mb-16 text-center")
				p(class="text-brand-accent") How We Work
				h2(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize") Our Approach
				p(class="text-zinc-500 w-full lg:w-2/3 mx-auto") We follow a structured yet flexible process that ensures your vision comes to life while maintaining the highest quality standards.
			
			.approach-grid(class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16")
				.approach-item(class="flex flex-col gap-6")
					.number(class="text-6xl lg:text-8xl font-outfit font-light text-zinc-200 leading-none") 01
					.content(class="flex flex-col gap-4")
						h3(class="font-outfit text-2xl lg:text-3xl font-medium tracking-tight capitalize") Discovery
						p(class="text-zinc-500 leading-relaxed") We begin every project with a deep dive into your business, goals, target audience, and market landscape. This foundation ensures our solutions are strategically aligned with your objectives.
				
				.approach-item(class="flex flex-col gap-6")
					.number(class="text-6xl lg:text-8xl font-outfit font-light text-zinc-200 leading-none") 02
					.content(class="flex flex-col gap-4")
						h3(class="font-outfit text-2xl lg:text-3xl font-medium tracking-tight capitalize") Strategy & Design
						p(class="text-zinc-500 leading-relaxed") Armed with insights, we develop comprehensive strategies and create compelling designs. Through iterative collaboration, we refine concepts until they perfectly capture your brand essence.
				
				.approach-item(class="flex flex-col gap-6")
					.number(class="text-6xl lg:text-8xl font-outfit font-light text-zinc-200 leading-none") 03
					.content(class="flex flex-col gap-4")
						h3(class="font-outfit text-2xl lg:text-3xl font-medium tracking-tight capitalize") Development
						p(class="text-zinc-500 leading-relaxed") Our technical team brings designs to life with clean, efficient code. We build scalable solutions that perform flawlessly across all devices and platforms.
				
				.approach-item(class="flex flex-col gap-6")
					.number(class="text-6xl lg:text-8xl font-outfit font-light text-zinc-200 leading-none") 04
					.content(class="flex flex-col gap-4")
						h3(class="font-outfit text-2xl lg:text-3xl font-medium tracking-tight capitalize") Launch & Growth
						p(class="text-zinc-500 leading-relaxed") We ensure smooth launches and provide ongoing support to help you grow. Our partnership extends beyond delivery, helping you maximize the impact of your new brand presence.

	section#stats(class="py-20 lg:py-32 bg-gray-50")
		.stats-container(class="px-4 lg:px-16 max-w-7xl mx-auto")
			.stats-grid(class="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12")
				.stat-item(class="flex flex-col gap-2 text-center")
					.number(class="font-outfit text-4xl lg:text-5xl font-medium") 100+
					.label(class="text-zinc-500 text-sm lg:text-base") Projects Delivered
				
				.stat-item(class="flex flex-col gap-2 text-center")
					.number(class="font-outfit text-4xl lg:text-5xl font-medium") 50+
					.label(class="text-zinc-500 text-sm lg:text-base") Happy Clients
				
				.stat-item(class="flex flex-col gap-2 text-center")
					.number(class="font-outfit text-4xl lg:text-5xl font-medium") 5+
					.label(class="text-zinc-500 text-sm lg:text-base") Years Experience
				
				.stat-item(class="flex flex-col gap-2 text-center")
					.number(class="font-outfit text-4xl lg:text-5xl font-medium") 15+
					.label(class="text-zinc-500 text-sm lg:text-base") Team Members

	section#cta(class="lg:px-16")
		.cta-container(class="px-8 lg:px-20 py-20 lg:py-32 bg-[#232323] lg:rounded-lg flex flex-col items-center gap-8 text-center")
			.heading(class="flex flex-col gap-4")
				h2(class="font-outfit text-3xl lg:text-5xl lg:font-light leading-snug lg:leading-[70px] tracking-tight capitalize text-white") Ready to work together? #[br] Let's create something #[span(class="font-bold text-brand-yellow") extraordinary.]
				p(class="text-zinc-400 text-lg lg:text-xl max-w-2xl") We're always excited to discuss new projects and explore how we can help bring your vision to life.
			button(class="group bg-transparent hover:bg-white text-white hover:text-black border border-white hover:border-transparent px-8 py-3 rounded-xl flex items-center gap-2 pointer-events-auto w-fit transition-all duration-300" @click="navigateTo('/contact')")
				p(class="capitalize font-medium") Get in touch
				svg-arrow(class="h-6 w-0 opacity-0 -translate-x-2 overflow-hidden transition-all duration-300 group-hover:w-6 group-hover:opacity-100 group-hover:translate-x-0")
</template>