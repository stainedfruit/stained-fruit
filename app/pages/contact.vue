<script setup lang="ts">
const settings = useSettings()

useHead({
	title: () => `Contact - ${settings.value.siteName} | ${settings.value.ogSiteName}`,
	meta: [
		{ name: 'description', content: () => `Contact - ${settings.value.siteName} | ${settings.value.ogSiteName}` },
	],
})

const input = ref({
	firstName: '',
	lastName: '',
	email: '',
	phone: '',
	message: ''
})

const mapOuter = {
	position: 'relative',
	textAlign: 'right',
	height: '100%',
	width: '100%',
}
const gmapCanvas = {
	overflow: 'hidden',
	background: 'none !important',
	height: '100%',
	width: '100%',
}
</script>

<template lang="pug">
section#contact(class="max-lg:mt-32 py-20 lg:pt-40 lg:pb-20")
	.content(class="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16 px-4 lg:px-16")
		div(class="flex flex-col gap-4 col-span-2")
			.heading
				h1(class="text-sm font-bold tracking-tight font-outfit uppercase") Get in touch
			.description
				p(class="text-xl lg:text-5xl leading-relaxed tracking-tight font-light") Interested in discussing a project with us?

section#form(class="pb-16 md:pb-32")
	div(class="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20 px-4 md:px-16")
		.form(class="md:col-span-2")
			form(novalidate="" class="group")
				div(class="grid grid-cols-1 md:grid-cols-2 gap-8")
					div
						label.layer-primary(for="firstName") First Name
						input(required id="firstName" type="text" v-model="input.firstName" placeholder="Enter your first name" class="peer w-full text-sm pt-2 pb-4 border-b border-gray-300 bg-white text-gray-800 focus:outline-none focus:border-b focus:border-brand-green [&:not(:placeholder-shown):not(:focus):invalid]:text-red-600 [&:not(:placeholder-shown):not(:focus):invalid]:border-red-600")
					div
						label.layer-primary(for="lastName") Last Name
						input(required id="lastName" type="text" v-model="input.lastName" placeholder="Enter your last name" class="peer w-full text-sm pt-2 pb-4 border-b border-gray-300 bg-white text-gray-800 focus:outline-none focus:border-b focus:border-brand-green [&:not(:placeholder-shown):not(:focus):invalid]:text-red-600 [&:not(:placeholder-shown):not(:focus):invalid]:border-red-600")
					div(class="md:col-span-2")
						label.layer-primary(for="email") Email
						input(required id="email" type="email" v-model="input.email" placeholder="Enter your email" class="peer w-full text-sm pt-2 pb-4 border-b border-gray-300 bg-white text-gray-800 focus:outline-none focus:border-b focus:border-brand-green [&:not(:placeholder-shown):not(:focus):invalid]:text-red-600 [&:not(:placeholder-shown):not(:focus):invalid]:border-red-600")
					div(class="md:col-span-2")
						label.layer-primary(for="phone") Phone
						input(required id="phone" type="tel" v-model="input.phone" placeholder="Enter your phone number" class="peer w-full text-sm pt-2 pb-4 border-b border-gray-300 bg-white text-gray-800 focus:outline-none focus:border-b focus:border-brand-green [&:not(:placeholder-shown):not(:focus):invalid]:text-red-600 [&:not(:placeholder-shown):not(:focus):invalid]:border-red-600")
					div(class="md:col-span-2")
						label.layer-primary(for="message") Message
						textarea.form-input(id="message" name="message" rows="5" v-model="input.message" placeholder="Enter your message" class="w-full text-sm pt-2 pb-4 border-b border-gray-300 bg-white text-gray-800 focus:outline-none focus:border-b focus:border-brand-green resize-none")
					div
						button(class="bg-black hover:bg-green-400 duration-300 text-white px-8 py-4 text-sm uppercase" type="submit") Submit
</template>