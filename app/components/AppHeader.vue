<script setup lang="ts">
const props = defineProps<{ show: boolean }>()

const { $gsap } = useNuxtApp()
const header = ref<HTMLElement>()

watch(() => props.show, (isOpen) => {
	$gsap.to(header.value, {
		yPercent: isOpen ? -100 : 0,
		duration: 0.5,
		ease: isOpen ? 'power3.in' : 'power3.out',
	})
})
</script>

<template lang="pug">
header(ref="header" class="py-6 absolute top-0 left-0 w-full z-50 overflow-hidden pointer-events-none")
	div(class="flex px-4 md:px-16")
		.logo(class="cursor-pointer pointer-events-auto" @click="navigateTo('/')")
			svg-logo(class="size-24")
		div(class="ms-auto flex items-center gap-4")
			.hamburger(class="pointer-events-auto" @click="$emit('toggleShow')")
				svg-hamburger(:class="['size-8', { 'text-white': $route.path.startsWith('/services/'), 'text-black': !$route.path.startsWith('/services/') }]")
</template>
