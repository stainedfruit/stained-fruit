<script setup lang="ts">
const { $gsap } = useNuxtApp() as any
const menu = ref()
const list = ref()
const isVisible = ref(false)

const props = defineProps({
	show: Boolean,
})
defineEmits(['toggleShow'])

const nav = useNavigation()

watch(() => props.show, (newValue) => {
	if (newValue) {
		isVisible.value = true
		nextTick(() => {
			$gsap.set(list.value, {
				y: 50,
				opacity: 0,
			})
			$gsap.from(menu.value, {
				yPercent: -100,
				duration: 0.8,
				ease: "power4.out",
				onComplete: () => {
					$gsap.to(list.value, {
						y: 0,
						opacity: 1,
						duration: 0.3,
						stagger: 0.1,
						ease: "power3.out",
					})
				}
			})
		})
	} else {
		$gsap.to(menu.value, {
			duration: 0.5,
			yPercent: -100,
			ease: "power3.in",
			opacity: 0,
			onComplete: () => {
				isVisible.value = false
			}
		})
	}
})
</script>

<template lang="pug">
div
	nav(ref="menu" class="fixed top-0 right-0 z-20 bg-[#f6f3eb] backdrop-blur-lg w-full h-dvh px-4 lg:px-16 py-20 flex items-end" v-if="isVisible")
		div
			ul(class="*:tracking-tight uppercase font-light text-white/ space-y-4 text-6xl lg:text-7xl pt-12 font-manrope")
				li(ref="list" v-for="(item, index) in nav" :key="index") #[NuxtLink(:to="item.href" exactActiveClass='active' @click="$emit('toggleShow')" class="hover:text-brand-accent duration-300") {{ item.name }}]
</template>

<style scoped>
.active {
	color: #f1da68;
}

/* nav {
	background: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' fill='white' opacity='0.8'/%3E%3C/svg%3E"), radial-gradient(circle at 99.6901% 99.2308%, #f6f3eb, transparent 35%), linear-gradient(121deg, #f6f3eb, #f6f3eb);
  background-blend-mode: overlay, normal;
} */
</style>