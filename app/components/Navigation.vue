<script setup lang="ts">
const { $gsap } = useNuxtApp() as any
const menu = ref()
const mainList = ref()
const childrenList = ref()
const backButton = ref()
const isVisible = ref(false)
const currentView = ref<'main' | 'children'>('main')
const currentParent = ref<any>(null)

const props = defineProps({
	show: Boolean,
})

const emit = defineEmits(['toggleShow'])

const nav = useNavigation()

const showChildren = (item: any) => {
	if (!item.children || item.children.length === 0) return
	
	currentParent.value = item
	currentView.value = 'children'
	
	nextTick(() => {
		// Hide main list
		if (mainList.value && Array.isArray(mainList.value)) {
			$gsap.to(mainList.value, {
				x: -100,
				opacity: 0,
				duration: 0.4,
				ease: "power3.in",
			})
		}
		
		// Show children list and back button
		if (childrenList.value && Array.isArray(childrenList.value)) {
			$gsap.set(childrenList.value, {
				x: 100,
				opacity: 0,
			})
			
			$gsap.to(childrenList.value, {
				x: 0,
				opacity: 1,
				duration: 0.4,
				stagger: 0.08,
				ease: "power3.out",
			})
		}
		
		if (backButton.value) {
			$gsap.set(backButton.value, {
				opacity: 0,
			})
			
			$gsap.to(backButton.value, {
				opacity: 1,
				duration: 0.3,
				delay: 0.2,
			})
		}
	})
}

const showMain = () => {
	// Hide children list and back button
	if (childrenList.value && Array.isArray(childrenList.value)) {
		$gsap.to(childrenList.value, {
			x: 100,
			opacity: 0,
			duration: 0.4,
			ease: "power3.in",
		})
	}
	
	if (backButton.value) {
		$gsap.to(backButton.value, {
			opacity: 0,
			duration: 0.3,
		})
	}
	
	// Show main list
	nextTick(() => {
		if (mainList.value && Array.isArray(mainList.value)) {
			$gsap.set(mainList.value, {
				x: -100,
				opacity: 0,
			})
			
			$gsap.to(mainList.value, {
				x: 0,
				opacity: 1,
				duration: 0.4,
				stagger: 0.08,
				ease: "power3.out",
				onComplete: () => {
					currentView.value = 'main'
					currentParent.value = null
				}
			})
		} else {
			currentView.value = 'main'
			currentParent.value = null
		}
	})
}

const handleItemClick = (item: any, event?: Event) => {
	if (item.children && item.children.length > 0) {
		event?.preventDefault()
		showChildren(item)
	} else {
		// Regular navigation item
		emit('toggleShow')
	}
}

watch(() => props.show, (newValue) => {
	if (newValue) {
		isVisible.value = true
		currentView.value = 'main'
		currentParent.value = null
		nextTick(() => {
			if (mainList.value && Array.isArray(mainList.value)) {
				$gsap.set(mainList.value, {
					y: 50,
					opacity: 0,
				})
			}
			if (childrenList.value && Array.isArray(childrenList.value)) {
				$gsap.set(childrenList.value, {
					x: 100,
					opacity: 0,
				})
			}
			if (backButton.value) {
				$gsap.set(backButton.value, {
					opacity: 0,
				})
			}
			$gsap.from(menu.value, {
				yPercent: -100,
				duration: 0.8,
				ease: "power4.out",
				onComplete: () => {
					if (mainList.value && Array.isArray(mainList.value)) {
						$gsap.to(mainList.value, {
							y: 0,
							opacity: 1,
							duration: 0.3,
							stagger: 0.1,
							ease: "power3.out",
						})
					}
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
				currentView.value = 'main'
				currentParent.value = null
			}
		})
	}
})
</script>

<template lang="pug">
div
	nav(ref="menu" class="fixed top-0 right-0 z-20 bg-[#f6f3eb] backdrop-blur-lg w-full h-dvh px-4 lg:px-16 py-20 flex items-end" v-if="isVisible")
		div(class="w-full relative")
			//- Back button
			button(ref="backButton" @click="showMain" class="absolute top-0 left-0 mb-8 text-lg lg:text-xl font-manrope uppercase tracking-tight hover:text-brand-accent duration-300 flex items-center gap-2 opacity-0" v-if="currentView === 'children'")
				span ← Back
			
			//- Main menu
			ul(class="*:tracking-tight uppercase font-light space-y-4 text-6xl lg:text-7xl pt-12 font-manrope" v-if="currentView === 'main'")
				li(ref="mainList" v-for="(item, index) in nav" :key="index")
					span(v-if="item.children && item.children.length > 0" @click="handleItemClick(item)" class="cursor-pointer hover:text-brand-accent duration-300") {{ item.name }}
					NuxtLink(v-else :to="item.href" exactActiveClass='active' @click="handleItemClick(item)" class="hover:text-brand-accent duration-300") {{ item.name }}
			
			//- Children menu
			ul(class="*:tracking-tight uppercase font-light space-y-4 text-2xl lg:text-5xl pt-12 font-manrope w-full" v-if="currentView === 'children' && currentParent")
				li(ref="childrenList" v-for="(child, index) in currentParent.children" :key="index")
					NuxtLink(:to="child.href" exactActiveClass='active' @click="$emit('toggleShow')" class="hover:text-brand-accent duration-300") {{ child.name }}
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