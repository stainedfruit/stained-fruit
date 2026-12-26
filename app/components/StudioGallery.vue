<script setup lang="ts">
import { photographyTabs, type StudioPhoto } from '~/assets/data'

const props = defineProps<{
	photos: StudioPhoto[]
}>()

interface GalleryTab {
	id: string
	label: string
}

const FEATURED_TAB: GalleryTab = { id: 'featured', label: 'Featured' }
const tabs: GalleryTab[] = [FEATURED_TAB, ...photographyTabs]

const activeTab = ref<string>(FEATURED_TAB.id)
const selectedIndex = ref<number | null>(null)
const grid = ref<HTMLElement | null>(null)

const filteredPhotos = computed<StudioPhoto[]>(() => {
	if (activeTab.value === FEATURED_TAB.id) return props.photos
	return props.photos.filter((photo) => photo.categories.includes(activeTab.value))
})

const { spans } = useMasonry(grid, () => filteredPhotos.value.map((photo) => photo.src))

const itemSpan = (index: number): number => spans.value[index] ?? 1

const selectedPhoto = computed<StudioPhoto | null>(() => {
	if (selectedIndex.value === null) return null
	return filteredPhotos.value[selectedIndex.value] ?? null
})

const selectTab = (tabId: string): void => {
	if (tabId === activeTab.value) return
	activeTab.value = tabId
	selectedIndex.value = null
}

const openPhoto = (index: number): void => {
	selectedIndex.value = index
}

const closeLightbox = (): void => {
	selectedIndex.value = null
}

const showAdjacent = (direction: 1 | -1): void => {
	const count = filteredPhotos.value.length
	if (selectedIndex.value === null || count === 0) return
	selectedIndex.value = (selectedIndex.value + direction + count) % count
}

const onKeydown = (event: KeyboardEvent): void => {
	if (selectedIndex.value === null) return
	if (event.key === 'Escape') closeLightbox()
	if (event.key === 'ArrowRight') showAdjacent(1)
	if (event.key === 'ArrowLeft') showAdjacent(-1)
}

watch(selectedIndex, (index) => {
	if (!import.meta.client) return
	document.body.style.overflow = index === null ? '' : 'hidden'
})

onMounted(() => {
	window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
	window.removeEventListener('keydown', onKeydown)
	if (import.meta.client) document.body.style.overflow = ''
})
</script>

<template lang="pug">
.gallery
	.tabs(role="tablist" class="flex gap-6 lg:gap-10 overflow-x-auto border-b border-zinc-200 px-4 lg:px-16 pt-8 lg:pt-12 mb-8 lg:mb-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden")
		button(
			v-for="tab in tabs"
			:key="tab.id"
			type="button"
			role="tab"
			:aria-selected="activeTab === tab.id"
			class="relative shrink-0 pb-4 text-sm lg:text-base whitespace-nowrap transition-colors duration-300 cursor-pointer"
			:class="activeTab === tab.id ? 'text-brand-black font-medium after:absolute after:inset-x-0 after:-bottom-px after:h-[2px] after:bg-brand-black' : 'text-zinc-500 hover:text-brand-black'"
			@click="selectTab(tab.id)"
		) {{ tab.label }}

	.grid(ref="grid" role="tabpanel" class="px-4 lg:px-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[4px] gap-4 lg:gap-5 items-start")
		button(
			v-for="(photo, index) in filteredPhotos"
			:key="photo.src"
			type="button"
			data-masonry-item
			:style="{ gridRowEnd: `span ${itemSpan(index)}` }"
			class="group relative block w-full overflow-hidden bg-brand-tan cursor-zoom-in"
			:aria-label="`View ${photo.alt}`"
			@click="openPhoto(index)"
		)
			NuxtImg(
				:src="photo.src"
				:alt="photo.alt"
				:width="photo.width"
				:height="photo.height"
				class="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
				sizes="sm:100vw md:50vw lg:33vw"
				loading="lazy"
				quality="80"
			)
			span(class="absolute left-3 bottom-3 max-w-[calc(100%-1.5rem)] bg-black/70 px-3 py-1.5 text-xs text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100") {{ photo.alt }}

	p(v-if="!filteredPhotos.length" class="py-16 text-center text-zinc-500") No photos in this category yet.

	Teleport(to="body")
		Transition(
			enter-active-class="transition-opacity duration-300"
			enter-from-class="opacity-0"
			leave-active-class="transition-opacity duration-200"
			leave-to-class="opacity-0"
		)
			.lightbox(
				v-if="selectedPhoto"
				role="dialog"
				aria-modal="true"
				:aria-label="selectedPhoto.alt"
				class="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 lg:p-12"
				@click.self="closeLightbox"
			)
				button(
					type="button"
					class="absolute top-4 right-4 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-white/20 cursor-pointer"
					aria-label="Close gallery"
					@click="closeLightbox"
				)
					svg-close(class="size-5")
				button(
					type="button"
					class="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-white/20 cursor-pointer"
					aria-label="Previous photo"
					@click="showAdjacent(-1)"
				)
					svg-chevron(class="size-6 rotate-90")
				button(
					type="button"
					class="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-white/20 cursor-pointer"
					aria-label="Next photo"
					@click="showAdjacent(1)"
				)
					svg-chevron(class="size-6 -rotate-90")
				figure(class="flex flex-col items-center gap-4 max-h-full")
					NuxtImg(
						:key="selectedPhoto.src"
						:src="selectedPhoto.src"
						:alt="selectedPhoto.alt"
						class="max-h-[80vh] w-auto max-w-full object-contain"
						sizes="sm:100vw lg:90vw"
						quality="90"
					)
					figcaption(class="text-sm text-white/80 text-center") {{ selectedPhoto.alt }}
</template>
