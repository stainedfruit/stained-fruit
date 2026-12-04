<script setup lang="ts">
interface LinkItem {
	title: string
	href: string
}

interface AccordionItem {
	title: string
	links: LinkItem[]
}

defineProps<{ accordionItems: AccordionItem[] }>()

const openIndex = ref<number | null>(null)

const toggle = (index: number) => {
	openIndex.value = openIndex.value === index ? null : index
}
</script>

<template lang="pug">
.accordion
	.accordion-item(v-for="(item, index) in accordionItems" :key="item.title" class="border-t border-zinc-200")
		.container
			.accordion-header(class="py-4 flex items-center" @click="toggle(index)")
				h3(class="capitalize") {{ item.title }}
				div(class="ms-auto") {{ openIndex === index ? '-' : '+' }}
			.accordion-content(v-if="openIndex === index" class="py-4")
				ul(class="flex flex-col gap-4 text-neutral-500 text-sm")
					li(v-for="link in item.links" :key="link.href")
						NuxtLink(:to="link.href") {{ link.title }}
</template>
