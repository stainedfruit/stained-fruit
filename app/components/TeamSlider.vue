<script setup lang="ts">
import type { TeamMember } from '~/assets/data'

const props = defineProps<{
	members: TeamMember[]
}>()

const activeIndex = ref(0)
const isExpanded = ref(false)

const activeMember = computed<TeamMember>(() => props.members[activeIndex.value]!)
const nextIndex = computed(() => (activeIndex.value + 1) % props.members.length)
const nextMember = computed<TeamMember>(() => props.members[nextIndex.value]!)

const activePhoto = computed(() => ({
	src: activeMember.value.image,
	alt: `Portrait of ${activeMember.value.name}`,
}))

const nextPhoto = computed(() => ({
	src: nextMember.value.image,
	alt: `Portrait of ${nextMember.value.name}`,
}))

const bioId = computed(
	() => `team-bio-${activeMember.value.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
)

const selectMember = (index: number): void => {
	if (index === activeIndex.value) return
	activeIndex.value = index
	isExpanded.value = false
}

const toggleBio = (): void => {
	isExpanded.value = !isExpanded.value
}
</script>

<template lang="pug">
article(class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch")
	.content-column(class="lg:col-span-7 flex flex-col gap-6 lg:pt-6")
		Transition(
			enter-active-class="transition duration-500 ease-out"
			enter-from-class="opacity-0 translate-y-4"
			enter-to-class="opacity-100 translate-y-0"
			leave-active-class="transition duration-300 ease-in"
			leave-from-class="opacity-100 translate-y-0"
			leave-to-class="opacity-0 -translate-y-2"
			mode="out-in"
		)
			.member-details(:key="activeMember.name" class="flex flex-col gap-6")
				h2(data-reveal-item class="font-outfit text-4xl lg:text-5xl font-medium tracking-tight text-brand-black") {{ activeMember.name }}
				p(data-reveal-item class="text-lg lg:text-lg text-brand-accent") {{ activeMember.role }}
				div(data-reveal-item class="h-px w-14 bg-zinc-300")
				.bio-wrapper(
					data-reveal-item
					class="relative max-w-xl overflow-hidden transition-[height] duration-500 ease-in-out [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
					:class="isExpanded ? 'h-[28rem] overflow-y-auto pr-4 overscroll-contain' : 'h-56'"
				)
					.bio(:id="bioId")
						.bio-inner(class="flex flex-col gap-6")
							.story(class="flex flex-col gap-4")
								p(v-for="paragraph in activeMember.paragraphs" :key="paragraph" class="text-zinc-500 text-sm leading-loose") {{ paragraph }}
							p(class="font-outfit text-xl lg:text-2xl tracking-tight text-brand-black") {{ activeMember.closing }}
							p(v-if="activeMember.note" class="text-zinc-500 text-sm leading-relaxed") {{ activeMember.note }}
							.links(class="flex flex-wrap gap-x-8 gap-y-4 pt-2")
								NuxtLink(
									v-for="link in activeMember.links"
									:key="link.label"
									:to="link.href"
									class="w-fit border-b border-black pb-2 uppercase tracking-[1px] text-xs hover:text-brand-yellow hover:border-brand-yellow duration-300"
								) {{ link.label }}
					.fade(
						class="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/90 to-transparent transition-opacity duration-500"
						:class="{ 'opacity-0': isExpanded }")
				button(
					type="button"
					class="inline-flex w-fit items-center gap-2 text-sm text-brand-black transition-opacity duration-300 hover:opacity-70"
					:aria-expanded="isExpanded"
					:aria-controls="bioId"
					@click="toggleBio"
				)
					span {{ isExpanded ? 'Read less' : 'Read more' }}
					svg-chevron(class="h-4 w-4 transition-transform duration-300" :class="{ 'rotate-180': isExpanded }")
	.photo-column(data-reveal-item class="lg:col-span-5 relative")
		.photo(data-reveal-clip class="aspect-[3/4] overflow-hidden bg-brand-tan [clip-path:inset(0_0_100%_0)]")
			Transition(
				enter-active-class="transition duration-700 ease-out"
				enter-from-class="opacity-0 scale-105"
				enter-to-class="opacity-100 scale-100"
				leave-active-class="transition duration-500 ease-in"
				leave-from-class="opacity-100 scale-100"
				leave-to-class="opacity-0 scale-95"
				mode="out-in"
			)
				NuxtImg(
					:key="activeMember.name"
					v-bind="activePhoto"
					class="w-full h-full object-cover object-center"
					sizes="sm:400px md:600px lg:800px"
					quality="80"
					format="webp"
				)
		button(
			type="button"
			class="group absolute bottom-4 left-4 lg:bottom-0 lg:left-auto lg:right-full lg:mr-6 w-24 2xl:w-28 aspect-[3/4] overflow-hidden bg-brand-tan cursor-pointer"
			:aria-label="`View ${nextMember.name}'s profile`"
			@click="selectMember(nextIndex)"
		)
			NuxtImg(
				v-bind="nextPhoto"
				class="w-full h-full object-cover object-[50%_15%] transition-transform duration-500 group-hover:scale-105"
				sizes="120px"
				quality="80"
				format="webp"
			)
</template>
