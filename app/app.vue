<script setup lang="ts">
const { $lenis } = useNuxtApp() as any
const settings = useSettings()

useHead({
	title: () => `${settings.value.siteName} | ${settings.value.ogSiteName}`,
	htmlAttrs: {
    lang: 'en'
  },
  link: [
    {
      rel: 'icon',
      type: 'image/ico',
      href: '/favicon.ico'
    }
  ]
})

useSeoMeta({
	title: () => `${settings.value.siteName} | ${settings.value.ogSiteName}`,
	ogTitle: () => `${settings.value.siteName} | ${settings.value.ogSiteName}`,
	description: () => settings.value.siteDescription,
	ogDescription: () => settings.value.siteDescription,
	ogType: 'website',
	ogImage: 'https://res.cloudinary.com/dyr6sb7gn/image/upload/v1760099718/Stained%20Fruit/og.png',
	ogSiteName: () => `${settings.value.siteName} | ${settings.value.ogSiteName}`,
	ogUrl: () => settings.value.siteUrl,
	twitterCard: 'summary_large_image',
	twitterTitle: () => `${settings.value.siteName} | ${settings.value.ogSiteName}`,
	twitterImage: 'https://res.cloudinary.com/dyr6sb7gn/image/upload/v1760099718/Stained%20Fruit/og.png',
	twitterDescription: () => settings.value.siteDescription,
})

const show = ref(false)

const toggleShow = () => {
	show.value = !show.value

	if(show.value) {
		$lenis.stop()
	} else {
		$lenis.start()
	}
}
</script>

<template lang="pug">
.body-outlet(class="flex flex-col min-h-screen")
	app-header(@toggle-show="toggleShow" :show="show")
	Navigation(:show="show" @toggle-show="toggleShow")
	main(class="grow")
		NuxtPage
	app-footer(v-if="$route.path !== '/' && !$route.path.startsWith('/photography/booking-calendar/')")
</template>