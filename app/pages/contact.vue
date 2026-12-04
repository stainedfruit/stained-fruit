<script setup lang="ts">
const settings = useSettings()

const FIELD_CLASS =
	'peer w-full text-sm pt-2 pb-4 border-b border-gray-300 bg-white text-gray-800 focus:outline-none focus:border-b focus:border-brand-accent [&:not(:placeholder-shown):not(:focus):invalid]:text-red-600 [&:not(:placeholder-shown):not(:focus):invalid]:border-red-600'

const input = ref({
	firstName: '',
	lastName: '',
	email: '',
	phone: '',
	message: ''
})

useHead({
	title: () => `Contact - ${settings.value.siteName} | ${settings.value.ogSiteName}`,
	meta: [
		{ name: 'description', content: () => `Contact - ${settings.value.siteName} | ${settings.value.ogSiteName}` },
	],
})
</script>

<template lang="pug">
div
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
				form(novalidate class="group")
					div(class="grid grid-cols-1 md:grid-cols-2 gap-8")
						div
							label.layer-primary(for="firstName") First Name
							input(:class="FIELD_CLASS" id="firstName" type="text" v-model="input.firstName" placeholder="Enter your first name" required)
						div
							label.layer-primary(for="lastName") Last Name
							input(:class="FIELD_CLASS" id="lastName" type="text" v-model="input.lastName" placeholder="Enter your last name" required)
						div(class="md:col-span-2")
							label.layer-primary(for="email") Email
							input(:class="FIELD_CLASS" id="email" type="email" v-model="input.email" placeholder="Enter your email" required)
						div(class="md:col-span-2")
							label.layer-primary(for="phone") Phone
							input(:class="FIELD_CLASS" id="phone" type="tel" v-model="input.phone" placeholder="Enter your phone number" required)
						div(class="md:col-span-2")
							label.layer-primary(for="message") Message
							textarea(
								:class="[FIELD_CLASS, 'resize-none']"
								id="message"
								name="message"
								rows="5"
								v-model="input.message"
								placeholder="Enter your message"
							)
						div
							button(class="bg-black hover:bg-green-400 duration-300 text-white px-8 py-4 text-sm uppercase" type="submit") Submit
</template>
