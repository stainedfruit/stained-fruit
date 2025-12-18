<script setup lang="ts">
const settings = useSettings()

useHead({
	title: () => `Photography Packages - ${settings.value.siteName} | ${settings.value.ogSiteName}`,
	meta: [
		{
			name: 'description',
			content: 'Explore our photography packages including portraits, weddings, events, birthday sessions, and business photography services.'
		},
	],
})

const tabs = [
	{ id: 'birthday', label: 'Birthday' },
	{ id: 'portrait', label: 'Portrait' },
	{ id: 'weddings', label: 'Weddings' },
	{ id: 'event', label: 'Event' },
	{ id: 'business', label: 'Business' },
]

const activeTab = ref('birthday')

const setActiveTab = (tabId: string) => {
	activeTab.value = tabId
}
</script>

<template lang="pug">
div
	section#hero(class="relative pt-40 pb-0 lg:pt-40 lg:pb-0 flex items-center bg-gray-100 overflow-hidden")
		.hero-content(class="px-4 lg:px-16 py-20 lg:py-32 flex flex-col gap-8")
			.breadcrumb(class="flex items-center gap-2 text-sm text-zinc-500")
				NuxtLink(to="/" class="hover:text-black transition-colors") Home
				span /
				NuxtLink(to="/services/photography-and-videography" class="hover:text-black transition-colors") Photography
				span /
				span(class="text-black") Packages
			.heading(class="flex flex-col gap-4")
				h1(class="font-outfit text-3xl lg:text-4xl lg:font-medium tracking-tight capitalize") Photography Packages
				p(class="text-zinc-500 max-w-3xl") Professional photography services tailored to capture your most important moments. From intimate portraits to grand celebrations, we deliver stunning visuals that tell your story.

	section#packages(class="py-20 lg:py-32")
		.packages-container(class="px-4 lg:px-16")
			//- Tab Navigation
			.tabs-navigation(class="flex overflow-x-auto gap-2 lg:gap-4 mb-12 lg:mb-16 border-b border-zinc-200 pb-4")
				button(
					v-for="tab in tabs"
					:key="tab.id"
					@click="setActiveTab(tab.id)"
					:class="['px-4 lg:px-6 py-2 lg:py-3 text-sm lg:text-base font-medium transition-all duration-300 rounded-lg', activeTab === tab.id ? 'bg-brand-black text-white' : 'bg-transparent text-zinc-600 hover:bg-zinc-100']"
				) {{ tab.label }}

			//- Tab Content
			.tabs-content

				//- Birthday Tab
				.tab-panel(v-show="activeTab === 'birthday'")
					.package-section(class="max-w-4xl")
						.package-header(class="mb-8")
							h2(class="font-outfit text-2xl lg:text-3xl font-medium tracking-tight mb-4") Free Birthday Photo Session
						.package-description(class="mb-8")
							p(class="text-zinc-600 leading-relaxed text-justify") This complimentary birthday experience is designed to bring out your personality, confidence, and energy while celebrating your special day. The session is crafted with a cinematic and stylish approach, giving you photos that feel professional, polished, and meaningful. You will receive full posing guidance, creative direction, and a personalized experience that helps you feel comfortable and confident in front of the camera.
						
						.package-details(class="mb-8")
							h3(class="font-outfit text-lg font-semibold mb-4 uppercase tracking-wide") Package Details:
							ul(class="space-y-2 text-zinc-600")
								li(class="flex items-start gap-2")
									span •
									span 30-minute professional photo session
								li(class="flex items-start gap-2")
									span •
									span 5 fully edited, high quality images
								li(class="flex items-start gap-2")
									span •
									span Your choice of indoor or outdoor location
								li(class="flex items-start gap-2")
									span •
									span Private online gallery for viewing and downloading
								li(class="flex items-start gap-2")
									span •
									span Creativity and posing assistance provided throughout the shoot

						.package-addons(class="bg-zinc-50 p-6 rounded-lg mb-8")
							h3(class="font-outfit text-lg font-semibold mb-4 uppercase tracking-wide") Optional Addons:
							ul(class="space-y-2 text-zinc-600")
								li(class="flex items-start gap-2")
									span •
									span 4K cinematic birthday video
								li(class="flex items-start gap-2")
									span •
									span Balloon decorations or themed props
								li(class="flex items-start gap-2")
									span •
									span Additional edited photos available for purchase

						NuxtLink(to="/photography/booking-calendar/birthday-session" class="inline-block bg-brand-black text-white px-8 py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors duration-300") Book Now

				//- Portrait Tab
				.tab-panel(v-show="activeTab === 'portrait'")
					.packages-grid(class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16")
						//- Basic Portrait Package
						.package-card
							.package-header(class="mb-6")
								h2(class="font-outfit text-2xl lg:text-3xl font-medium tracking-tight") Basic Portrait Package
								p(class="text-xl lg:text-2xl font-outfit text-brand-accent mt-2") $299
							.package-description(class="mb-8")
								p(class="text-zinc-600 leading-relaxed text-justify") This package is ideal for individuals who want a clean, natural, and expressive portrait experience. Whether you're updating your profile photos, refreshing your branding, or simply capturing your personality, this session offers a simple and relaxed approach. You will receive full posing assistance and creative guidance to ensure your images look polished and confident.
							.package-includes(class="mb-8")
								h3(class="font-outfit text-lg font-semibold mb-4 uppercase tracking-wide") Includes:
								ul(class="space-y-2 text-zinc-600")
									li(class="flex items-start gap-2")
										span •
										span 1-hour outdoor portrait session
									li(class="flex items-start gap-2")
										span •
										span 10 professionally retouched images
									li(class="flex items-start gap-2")
										span •
										span Private online gallery
									li(class="flex items-start gap-2")
										span •
										span Light posing guidance and direction throughout
							NuxtLink(to="/photography/booking-calendar/basic-portrait" class="inline-block bg-brand-black text-white px-8 py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors duration-300") Book Now

						//- Premium Portrait Package
						.package-card
							.package-header(class="mb-6")
								h2(class="font-outfit text-2xl lg:text-3xl font-medium tracking-tight") Premium Portrait Package
								p(class="text-xl lg:text-2xl font-outfit text-brand-accent mt-2") $450
							.package-description(class="mb-8")
								p(class="text-zinc-600 leading-relaxed text-justify") A more elevated portrait experience designed for creators, influencers, professionals, and individuals who want a wider variety of looks and styles. With extended time and outfit flexibility, this package allows for dynamic creativity, multiple backgrounds, and more personalized direction. The final edits include refined color grading, enhanced lighting, and professional retouching.
							.package-includes(class="mb-8")
								h3(class="font-outfit text-lg font-semibold mb-4 uppercase tracking-wide") Includes:
								ul(class="space-y-2 text-zinc-600")
									li(class="flex items-start gap-2")
										span •
										span 2-hour studio or outdoor portrait session
									li(class="flex items-start gap-2")
										span •
										span 20 high quality edited images
									li(class="flex items-start gap-2")
										span •
										span Multiple outfit changes allowed
									li(class="flex items-start gap-2")
										span •
										span Professional posing and creative guidance
							NuxtLink(to="/photography/booking-calendar/premium-portrait" class="inline-block bg-brand-black text-white px-8 py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors duration-300") Book Now

				//- Weddings Tab
				.tab-panel(v-show="activeTab === 'weddings'")
					.packages-grid(class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16")
						//- Basic Wedding Package
						.package-card
							.package-header(class="mb-6")
								h2(class="font-outfit text-2xl lg:text-3xl font-medium tracking-tight") Basic Wedding Package
								p(class="text-xl lg:text-2xl font-outfit text-brand-accent mt-2") $1,999
							.package-description(class="mb-8")
								p(class="text-zinc-600 leading-relaxed text-justify") This package is perfect for couples who need essential wedding coverage while still capturing the key emotional and memorable moments of the day. From the ceremony to the portraits, you will receive a beautiful collection of images that tell the story of your special day. Each photo is carefully edited to enhance color, lighting, and emotional impact.
							.package-includes(class="mb-6")
								h3(class="font-outfit text-lg font-semibold mb-4 uppercase tracking-wide") Includes:
								ul(class="space-y-2 text-zinc-600")
									li(class="flex items-start gap-2")
										span •
										span 6 hours of wedding day coverage
									li(class="flex items-start gap-2")
										span •
										span One photographer/videographer
									li(class="flex items-start gap-2")
										span •
										span 30 fully edited images
									li(class="flex items-start gap-2")
										span •
										span 1,000+ total photos delivered
									li(class="flex items-start gap-2")
										span •
										span 3-7 day gallery delivery
									li(class="flex items-start gap-2")
										span •
										span Online gallery with print store
									li(class="flex items-start gap-2")
										span •
										span Travel included (NH, MA, RI)
							.package-addon(class="bg-zinc-50 p-4 rounded-lg mb-8")
								p(class="font-semibold") ADDON: 
									span(class="font-normal text-zinc-600") Cinematic recap video — $900
							NuxtLink(to="/photography/booking-calendar/basic-wedding" class="inline-block bg-brand-black text-white px-8 py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors duration-300") Book Now

						//- Deluxe Wedding Package
						.package-card
							.package-header(class="mb-6")
								h2(class="font-outfit text-2xl lg:text-3xl font-medium tracking-tight") Deluxe Wedding Package
								p(class="text-xl lg:text-2xl font-outfit text-brand-accent mt-2") $2,999
							.package-description(class="mb-8")
								p(class="text-zinc-600 leading-relaxed text-justify") A full day luxury wedding experience designed to capture every moment from preparation to the final celebration. This package is ideal for couples who want deep storytelling, emotional detail, and cinematic visuals that reflect the beauty of their day. You receive an engagement session, full wedding coverage, and a beautifully edited collection of premium wedding photos.
							.package-includes(class="mb-6")
								h3(class="font-outfit text-lg font-semibold mb-4 uppercase tracking-wide") Includes:
								ul(class="space-y-2 text-zinc-600")
									li(class="flex items-start gap-2")
										span •
										span Up to 10 hours of wedding day coverage
									li(class="flex items-start gap-2")
										span •
										span Engagement photoshoot included
									li(class="flex items-start gap-2")
										span •
										span 100 retouched images
									li(class="flex items-start gap-2")
										span •
										span 1,000+ raw photos delivered
									li(class="flex items-start gap-2")
										span •
										span Advanced cinematic color grading
							.package-addon(class="bg-zinc-50 p-4 rounded-lg mb-8")
								p(class="font-semibold") ADDON: 
									span(class="font-normal text-zinc-600") Full wedding film — $1,500
							NuxtLink(to="/photography/booking-calendar/deluxe-wedding" class="inline-block bg-brand-black text-white px-8 py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors duration-300") Book Now

				//- Event Tab
				.tab-panel(v-show="activeTab === 'event'")
					.package-section(class="max-w-4xl")
						.package-header(class="mb-8")
							h2(class="font-outfit text-2xl lg:text-3xl font-medium tracking-tight mb-4") Event Photography
						.package-description(class="mb-8")
							p(class="text-zinc-600 leading-relaxed text-justify") This package is ideal for birthdays, baby showers, corporate events, nightlife events, and family gatherings. The goal is to capture natural moments, authentic emotions, and the full atmosphere of your event. You receive a mixture of posed and candid images that highlight the environment, the people, and the celebration.
						
						.package-rate(class="mb-8 bg-brand-tan p-6 rounded-lg")
							h3(class="font-outfit text-lg font-semibold uppercase tracking-wide") RATE: 
								span(class="font-normal") $150/hr (2-hour minimum)

						.package-includes(class="mb-8")
							h3(class="font-outfit text-lg font-semibold mb-4 uppercase tracking-wide") Includes:
							ul(class="space-y-2 text-zinc-600")
								li(class="flex items-start gap-2")
									span •
									span High resolution lightly edited images
								li(class="flex items-start gap-2")
									span •
									span Unlimited photos captured
								li(class="flex items-start gap-2")
									span •
									span 3 day delivery
								li(class="flex items-start gap-2")
									span •
									span Online gallery included
								li(class="flex items-start gap-2")
									span •
									span Travel included (NH, MA, RI)

						.package-addons(class="bg-zinc-50 p-6 rounded-lg mb-8")
							h3(class="font-outfit text-lg font-semibold mb-4 uppercase tracking-wide") Addons:
							ul(class="space-y-2 text-zinc-600")
								li(class="flex items-start gap-2")
									span •
									span Video coverage — $250/hr
								li(class="flex items-start gap-2")
									span •
									span Red carpet setup — $250

						NuxtLink(to="/photography/booking-calendar/event-photography" class="inline-block bg-brand-black text-white px-8 py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors duration-300") Book Now

				//- Business Tab
				.tab-panel(v-show="activeTab === 'business'")
					.package-section(class="max-w-4xl")
						.package-header(class="mb-8")
							h2(class="font-outfit text-2xl lg:text-3xl font-medium tracking-tight mb-2") Business & Branding Photography
							p(class="text-xl lg:text-2xl font-outfit text-brand-accent") Basic Portrait Package — $299
						.package-description(class="mb-8")
							p(class="text-zinc-600 leading-relaxed text-justify") Professional branding visuals play a major role in how customers view your business. This service includes clean, modern, and polished images that elevate your brand identity. Whether you're promoting your products, showcasing your workplace, or building a visual brand identity, this package provides a complete set of high quality images tailored to your business goals.

						.package-services(class="mb-8")
							h3(class="font-outfit text-lg font-semibold mb-4 uppercase tracking-wide") Available Services:
							ul(class="space-y-2 text-zinc-600")
								li(class="flex items-start gap-2")
									span •
									span Corporate and individual headshots
								li(class="flex items-start gap-2")
									span •
									span Workplace lifestyle photography
								li(class="flex items-start gap-2")
									span •
									span Real estate and storefront photography
								li(class="flex items-start gap-2")
									span •
									span Dealership inventory photoshoots
								li(class="flex items-start gap-2")
									span •
									span Salon, spa, and barber branding images
								li(class="flex items-start gap-2")
									span •
									span Gym and fitness branding
								li(class="flex items-start gap-2")
									span •
									span Product photography
								li(class="flex items-start gap-2")
									span •
									span Monthly content creation for social media

						.package-note(class="bg-brand-tan p-6 rounded-lg mb-8")
							p(class="font-outfit font-medium text-lg") All business packages are customizable.

						NuxtLink(to="/photography/booking-calendar/business-branding" class="inline-block bg-brand-black text-white px-8 py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors duration-300") Book Now

	section#cta(class="mb-20")
		.cta-container(class="px-4 lg:px-16")
			div(class="bg-brand-black p-8 py-16 lg:py-20 rounded-lg flex flex-col items-center justify-center text-center gap-6")
				h2(class="font-outfit text-2xl lg:text-3xl font-medium text-white") Ready to book your session?
				p(class="text-zinc-400 max-w-2xl") Contact us today to discuss your photography needs and let us help you capture your most important moments.
				NuxtLink(to="/contact" class="bg-brand-yellow text-brand-black px-8 py-3 rounded-lg font-medium hover:bg-brand-accent transition-colors duration-300") Get in Touch
</template>
