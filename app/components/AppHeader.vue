<script setup lang="ts">
defineProps({
	show: {
		type: Boolean,
		required: true
	}
})
</script>

<template lang="pug">
header(class="py-6 absolute top-0 left-0 w-full z-50 overflow-hidden")
	div(class="flex px-4 md:px-16")
		.logo(class="cursor-pointer" @click="navigateTo('/')")
			svg-logo(class="size-24")
			//- Transition(name="logo-nav" mode="out-in")
				svg-logo(class="size-24" v-if="!show" key="logo")
				svg-logo(class="size-24" v-else key="logo-invert")
		div(class="ms-auto flex items-center gap-4")
			//- button(@click="navigateTo('/')" class="bg-gray-300 text-gray-700 px-6 py-2 rounded-full hover:bg-gray-200 transition-colors font-medium hidden lg:block") Let's Talk
			.hamburger(@click="$emit('toggleShow')")
				svg-hamburger(:class="['size-8', { 'fill-black': show, 'fill-black': !show }]")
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