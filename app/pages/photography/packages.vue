<script setup lang="ts">
const settings = useSettings()
const wixClient = useWixClient()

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

const TAB_KEYWORDS: Record<string, string[]> = {
	birthday: ['birthday'],
	portrait: ['portrait'],
	weddings: ['wedding'],
	event: ['event'],
	business: ['business', 'branding'],
}

const { data: services, status } = await useAsyncData('photography-services', async () => {
const res = await wixClient.services.queryServices().find()
return res.items ?? []
}, { server: false })

const servicesByTab = computed(() => {
	const grouped: Record<string, any[]> = {}
	for (const tab of tabs) {
		grouped[tab.id] = []
	}
	if (!services.value) return grouped

	for (const service of services.value) {
		const name = (service.name ?? '').toLowerCase()
		for (const tab of tabs) {
			const keywords = TAB_KEYWORDS[tab.id] ?? []
			if (keywords.some((kw) => name.includes(kw))) {
				const tabServices = grouped[tab.id]
				if (tabServices) {
					tabServices.push(service)
				}
				break
			}
		}
	}
	return grouped
})

const formatPrice = (service: any): string => {
	if (service.payment?.rateType === 'NO_FEE') return 'Free'
	const value = service.payment?.fixed?.price?.value
	const currency = service.payment?.fixed?.price?.currency ?? 'USD'
	if (!value) return 'Custom'
	return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(Number(value))
}

const getSlug = (service: any): string => {
	return (service.mainSlug?.name ?? service.name ?? '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/(^-|-$)/g, '')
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

	ClientOnly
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

				//- Loading State
				div(v-if="status === 'pending'" class="flex justify-center py-20")
					p(class="text-zinc-500") Loading packages...

				//- Tab Content
				.tabs-content(v-else)
					.tab-panel(
						v-for="tab in tabs"
						:key="tab.id"
						v-show="activeTab === tab.id"
					)
						//- Grid layout when multiple services in tab
						.packages-grid(
							:class="servicesByTab[tab.id]?.length > 1 ? 'grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16' : 'max-w-4xl'"
						)
							.package-card(
								v-for="service in servicesByTab[tab.id]"
								:key="service._id"
							)
								.package-header(class="mb-6")
									h2(class="font-outfit text-2xl lg:text-3xl font-medium tracking-tight") {{ service.name }}
									p(
										v-if="service.payment?.rateType !== 'NO_FEE'"
										class="text-xl lg:text-2xl font-outfit text-brand-accent mt-2"
									) {{ formatPrice(service) }}
								.package-description(class="mb-8" v-if="service.description")
									p(class="text-zinc-600 leading-relaxed text-justify") {{ service.description }}
								.package-tagline(class="mb-8 bg-brand-tan p-6 rounded-lg" v-if="service.tagLine")
									p(class="font-outfit font-medium") {{ service.tagLine }}
								NuxtLink(
									:to="`/photography/booking-calendar/${getSlug(service)}`"
									class="inline-block bg-brand-black text-white px-8 py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors duration-300"
								) Book Now

						//- Empty state
						p(
							v-if="!servicesByTab[tab.id]?.length"
							class="text-zinc-500 py-8"
						) No packages available in this category.

	section#cta(class="mb-20")
		.cta-container(class="px-4 lg:px-16")
			div(class="bg-brand-black p-8 py-16 lg:py-20 rounded-lg flex flex-col items-center justify-center text-center gap-6")
				h2(class="font-outfit text-2xl lg:text-3xl font-medium text-white") Ready to book your session?
				p(class="text-zinc-400 max-w-2xl") Contact us today to discuss your photography needs and let us help you capture your most important moments.
				NuxtLink(to="/contact" class="bg-brand-yellow text-brand-black px-8 py-3 rounded-lg font-medium hover:bg-brand-accent transition-colors duration-300") Get in Touch
</template>
