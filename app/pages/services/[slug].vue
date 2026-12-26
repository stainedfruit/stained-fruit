<script setup lang="ts">
import { services } from '~/assets/data'

const settings = useSettings()
const route = useRoute()

const service = computed(() => services.find((item) => item.slug === route.params.slug))

if (!service.value) {
	throw createError({
		statusCode: 404,
		statusMessage: 'Service not found'
	})
}

const description = computed(() => service.value?.description.replace(/^[ \t]+/gm, '').trim() ?? '')

useHead({
	title: () => `${service.value?.title} - ${settings.value.siteName} | ${settings.value.ogSiteName}`,
	meta: [
		{
			name: 'description',
			content: description.value.substring(0, 160)
		},
	],
})
</script>

<template lang="pug">
ServicePage(v-if="service" :service="service")
</template>
