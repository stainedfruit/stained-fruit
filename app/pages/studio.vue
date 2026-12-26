<script setup lang="ts">
import { services, studioPhotos } from '~/assets/data'

const settings = useSettings()

const studio = computed(() => services.find((item) => item.slug === 'photography-and-videography'))

if (!studio.value) {
	throw createError({
		statusCode: 404,
		statusMessage: 'Studio content not found'
	})
}

const description = computed(() => studio.value?.description.replace(/^[ \t]+/gm, '').trim() ?? '')

useHead({
	title: () => `Studio - ${settings.value.siteName} | ${settings.value.ogSiteName}`,
	meta: [
		{
			name: 'description',
			content: description.value.substring(0, 160)
		},
	],
})
</script>

<template lang="pug">
div
	ServicePage(v-if="studio" :service="studio" hide-description)
	section#studio-gallery(class="pb-20 lg:pb-32")
		StudioGallery(:photos="studioPhotos")
</template>
