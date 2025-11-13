<script setup lang="ts">
defineProps(['accordionItems', 'reason'])
const accordion_idx = ref(null)

const toggleAcc = (index: any) => {
	accordion_idx.value = accordion_idx.value === index ? null : index
}
const isOpen = (index: any) => accordion_idx.value === index
</script>

<template lang="pug">
.accordion
	.accordion-item(v-for="(item, idx) in accordionItems" :key="idx" class="border-t border-zinc-200")
		.container
			.accordion-header(class="py-4 flex items-center" @click="toggleAcc(idx)")
				h3(class="capitalize") {{ item.title }}
				div(v-if="isOpen(idx)" class="ms-auto") -
				div(v-else class="ms-auto") +
			.accordion-content(class="py-4" v-if="isOpen(idx)")
				//- p(class="capitalize text-neutral-500 text-sm") {{ item.content }}
				ul(class="columns-2 lg:columns-4 text-neutral-500 text-sm" v-if="reason === 'top'")
					li(v-for="(item, index) in item.flights" :key="index") #[NuxtLink(:to="item.href") {{ item.title }}]
				ul(class="flex flex-col gap-4 text-neutral-500 text-sm" v-if="reason === 'links'")
					li(v-for="(item, index) in item.links" :key="index") #[NuxtLink(:to="item.href") {{ item.title }}]
</template>