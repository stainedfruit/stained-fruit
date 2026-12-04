<script setup lang="ts">
import { photographyPackages, photographyTabs } from '~/assets/data'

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

const activeTab = ref(photographyTabs[0]?.id ?? '')

const packagesByTab = computed<Record<string, typeof photographyPackages>>(() => {
	const grouped: Record<string, typeof photographyPackages> = {}

	for (const tab of photographyTabs) {
		grouped[tab.id] = photographyPackages.filter((pkg) => pkg.tab === tab.id)
	}

	return grouped
})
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
			.tabs-navigation(class="flex overflow-x-auto gap-2 lg:gap-4 mb-12 lg:mb-16 border-b border-zinc-200 pb-4")
				button(
					v-for="tab in photographyTabs"
					:key="tab.id"
					@click="activeTab = tab.id"
					:class="['px-4 lg:px-6 py-2 lg:py-3 text-sm lg:text-base font-medium transition-all duration-300 rounded-lg', activeTab === tab.id ? 'bg-brand-black text-white' : 'bg-transparent text-zinc-600 hover:bg-zinc-100']"
				) {{ tab.label }}

			.tab-panel(
				v-for="tab in photographyTabs"
				:key="tab.id"
				v-show="activeTab === tab.id"
			)
				.packages-grid(
					:class="packagesByTab[tab.id].length > 1 ? 'grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16' : 'max-w-4xl'"
				)
					.package-card(v-for="pkg in packagesByTab[tab.id]" :key="pkg.name")
						h2(class="font-outfit text-2xl lg:text-3xl font-medium tracking-tight") {{ pkg.name }}
						p(v-if="pkg.price" class="text-xl lg:text-2xl font-outfit text-brand-accent mt-2") {{ pkg.price }}
						p(v-if="pkg.description" class="text-zinc-600 leading-relaxed mt-6") {{ pkg.description }}
						NuxtLink(
							to="/contact"
							class="inline-block mt-8 bg-brand-black text-white px-8 py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors duration-300"
						) Enquire Now

				p(v-if="!packagesByTab[tab.id].length" class="text-zinc-500 py-8") No packages available in this category.

	section#cta(class="mb-20")
		.cta-container(class="px-4 lg:px-16")
			div(class="bg-brand-black p-8 py-16 lg:py-20 rounded-lg flex flex-col items-center justify-center text-center gap-6")
				h2(class="font-outfit text-2xl lg:text-3xl font-medium text-white") Ready to book your session?
				p(class="text-zinc-400 max-w-2xl") Contact us today to discuss your photography needs and let us help you capture your most important moments.
				NuxtLink(to="/contact" class="bg-brand-yellow text-brand-black px-8 py-3 rounded-lg font-medium hover:bg-brand-accent transition-colors duration-300") Get in Touch
</template>
