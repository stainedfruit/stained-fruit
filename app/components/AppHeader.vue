<script setup lang="ts">
defineProps({
	show: {
		type: Boolean,
		required: true
	}
})
</script>

<template lang="pug">
header(class="py-6 absolute top-0 left-0 w-full z-50 overflow-hidden pointer-events-none")
	div(class="flex px-4 md:px-16")
		.logo(class="cursor-pointer pointer-events-auto" @click="navigateTo('/')")
			svg-logo(class="size-24")
		div(class="ms-auto flex items-center gap-4")
			.hamburger(class="pointer-events-auto" @click="$emit('toggleShow')")
				svg-hamburger(:class="['size-8 fill-black', { 'fill-white': $route.path.startsWith('/services/') || $route.path.startsWith('/photography/booking-calendar/'), '!fill-black': show }]")
</template>

<style scoped>
.logo-nav-enter-active, .logo-nav-leave-active  {
	transition: opacity 0.15s ease-in;
}

.logo-nav-enter-from,
.logo-nav-leave-to {
	opacity: 0;
}
</style>