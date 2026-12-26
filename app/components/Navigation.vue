<script setup lang="ts">
interface NavItem {
	name: string
	href?: string
	children?: NavItem[]
}

const props = defineProps<{ show: boolean }>()
const emit = defineEmits<{ toggleShow: [] }>()

const { $gsap } = useNuxtApp()

const menu = ref<HTMLElement>()
const backdrop = ref<HTMLElement>()
const mainList = ref<HTMLElement[]>([])
const childrenList = ref<HTMLElement[]>([])
const backButton = ref<HTMLElement>()
const isVisible = ref(false)
const currentView = ref<'main' | 'children'>('main')
const currentParent = ref<NavItem | null>(null)

const nav = useNavigation()

const SLIDE_DISTANCE = 100

const animateOut = (elements: HTMLElement[] | undefined, x: number, onComplete?: () => void) => {
	if (!elements?.length) {
		onComplete?.()
		return
	}

	$gsap.to(elements, {
		x,
		opacity: 0,
		duration: 0.4,
		ease: 'power3.in',
		onComplete,
	})
}

const animateIn = (elements: HTMLElement[] | undefined, fromX: number, fromY = 0) => {
	if (!elements?.length) return

	$gsap.set(elements, { x: fromX, y: fromY, opacity: 0 })
	$gsap.to(elements, {
		x: 0,
		y: 0,
		opacity: 1,
		duration: 0.4,
		stagger: 0.08,
		ease: 'power3.out',
	})
}

const showChildren = (item: NavItem) => {
	if (!item.children?.length) return

	currentParent.value = item

	animateOut(mainList.value, -SLIDE_DISTANCE, () => {
		currentView.value = 'children'

		nextTick(() => {
			animateIn(childrenList.value, SLIDE_DISTANCE)

			if (backButton.value) {
				$gsap.set(backButton.value, { opacity: 0 })
				$gsap.to(backButton.value, { opacity: 1, duration: 0.3, delay: 0.2 })
			}
		})
	})
}

const showMain = () => {
	if (backButton.value) {
		$gsap.to(backButton.value, { opacity: 0, duration: 0.3 })
	}

	animateOut(childrenList.value, SLIDE_DISTANCE, () => {
		currentView.value = 'main'
		currentParent.value = null

		nextTick(() => animateIn(mainList.value, -SLIDE_DISTANCE))
	})
}

const handleItemClick = (item: NavItem, event?: Event) => {
	if (item.children?.length) {
		event?.preventDefault()
		showChildren(item)
		return
	}

	emit('toggleShow')
}

watch(() => props.show, (isOpen) => {
	if (!isOpen) {
		$gsap.to(backdrop.value, {
			opacity: 0,
			duration: 0.5,
			ease: 'power3.in',
		})
		$gsap.to(menu.value, {
			duration: 0.5,
			xPercent: 100,
			ease: 'power3.in',
			opacity: 0,
			onComplete: () => {
				isVisible.value = false
				currentView.value = 'main'
				currentParent.value = null
			},
		})
		return
	}

	isVisible.value = true
	currentView.value = 'main'
	currentParent.value = null

	nextTick(() => {
		$gsap.set(mainList.value, { x: 40, opacity: 0 })
		$gsap.set(childrenList.value, { x: SLIDE_DISTANCE, opacity: 0 })
		$gsap.fromTo(backdrop.value, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' })

		if (backButton.value) {
			$gsap.set(backButton.value, { opacity: 0 })
		}

		$gsap.from(menu.value, {
			xPercent: 100,
			duration: 0.8,
			ease: 'power4.out',
			onComplete: () => {
				$gsap.to(mainList.value, {
					x: 0,
					opacity: 1,
					duration: 0.3,
					stagger: 0.1,
					ease: 'power3.out',
				})
			},
		})
	})
})
</script>

<template lang="pug">
div
	.backdrop(
		v-if="isVisible"
		ref="backdrop"
		@click="emit('toggleShow')"
		class="fixed inset-0 z-30 bg-black/40 backdrop-blur-md"
		aria-hidden="true"
	)
	nav(ref="menu" v-if="isVisible" class="fixed top-0 right-0 z-40 bg-black text-white w-full md:w-1/2 lg:w-1/3 h-dvh px-6 lg:px-12 py-20 flex items-end overflow-hidden")
		button(
			type="button"
			aria-label="Close menu"
			@click="emit('toggleShow')"
			class="absolute top-14 right-4 md:right-16 z-10 p-0 leading-none cursor-pointer text-white hover:text-brand-yellow duration-300"
		)
			svg-close(class="size-8")
		div(class="w-full relative")
			button(
				v-if="currentView === 'children'"
				ref="backButton"
				@click="showMain"
				class="absolute top-0 left-0 mb-8 text-base lg:text-lg font-manrope uppercase tracking-tight hover:text-brand-yellow duration-300 flex items-center gap-2 opacity-0"
			)
				span ← Back

			ul(v-if="currentView === 'main'" class="*:tracking-tight uppercase font-light space-y-4 text-3xl lg:text-4xl pt-12 font-manrope")
				li(ref="mainList" v-for="item in nav" :key="item.name")
					span(
						v-if="item.children?.length"
						@click="handleItemClick(item)"
						class="cursor-pointer hover:text-brand-yellow duration-300"
					) {{ item.name }}
					NuxtLink(
						v-else
						:to="item.href"
						exactActiveClass="active"
						@click="handleItemClick(item)"
						class="hover:text-brand-yellow duration-300"
					) {{ item.name }}

			ul(v-if="currentView === 'children' && currentParent" class="*:tracking-tight uppercase font-light space-y-4 text-lg lg:text-2xl pt-12 font-manrope w-full")
				li(ref="childrenList" v-for="child in currentParent.children" :key="child.name")
					NuxtLink(
						:to="child.href"
						exactActiveClass="active"
						@click="$emit('toggleShow')"
						class="hover:text-brand-yellow duration-300"
					) {{ child.name }}
</template>

<style scoped>
.active {
	color: var(--color-brand-yellow);
}
</style>
