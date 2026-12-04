<script setup lang="ts">
const settings = useSettings()

useHead({
	title: () => `Booking Confirmed - ${settings.value.siteName}`,
	meta: [
		{
			name: 'description',
			content: 'Your booking has been confirmed. We look forward to seeing you!',
		},
	],
})
</script>

<template lang="pug">
div(class="min-h-screen flex items-center justify-center bg-gray-100")
	.confirmation-card(class="max-w-lg w-full mx-4 bg-white rounded-lg p-8 lg:p-12 text-center")
		.icon(class="mb-6")
			svg(xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor")
				path(stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z")
		h1(class="font-outfit text-2xl lg:text-3xl font-medium mb-4") Booking Confirmed
		p(class="text-zinc-500 mb-8") Thank you for your booking. You'll receive a confirmation email shortly with all the details.
		.actions(class="flex flex-col gap-3")
			NuxtLink(to="/photography/packages" class="inline-block bg-brand-black text-white px-8 py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors duration-300") Browse More Services
			NuxtLink(to="/" class="inline-block text-zinc-500 hover:text-black transition-colors") Back to Home
</template>
