<template lang="pug">
footer(class="py-20 bg-gray-100 flex flex-col gap-32 selection:!bg-black")
	.cta-container(class="px-4 lg:px-16")
		.cta-content(class="flex flex-col gap-8")
			h1(class="text-white/ text-8xl font-medium text-center tracking-tighter leading-snug") Let's scale your #[br] brand, together.
			p(class="text-white/ text-center text-xl") Reach out to us: #[NuxtLink(to="mailto:hello@stainedfruit.com" class="text-brand-accent hover:underline duration-300") hello@stainedfruit.com]
	.footer-container(class="px-4 lg:px-16 text-white/")
		.footer-grid(class="flex justify-between")
			.column(class="flex flex-col gap-8")
				svg-logo(class="size-32")
				.address 93 Remington Street, #[br] Bridgeport, Connecticut
				.contact-info(class="flex flex-col gap-1")
					NuxtLink(to="mailto:hello@stainedfruit.com" class="hover:underline duration-300") hello@stainedfruit.com
					NuxtLink(to="tel:+16179590984" class="hover:underline duration-300") +1 (617) 959-0984
			.column(class="flex flex-col gap-6")
				h2(class="text-sm font-medium") Company
				ul(class="text-zinc-500 flex flex-col gap-2")
					li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") Case Studies]
					li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") About Us]
					li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") Contact Us]
			.column(class="flex flex-col gap-6")
				h2(class="text-sm font-medium") Services
				ul(class="text-zinc-500 flex flex-wrap lg:h-[140px] flex-col gap-y-2 gap-x-20")
					li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") Web Development]
					li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") Branding]
					li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") AI Automation]
					li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") Email Marketing]
					li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") Digital Analytics]
					li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") Social Media]
					li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") Content Creation]
			.column(class="flex flex-col gap-6")
				h2(class="text-sm font-medium") Socials
				ul(class="text-zinc-500 flex flex-col gap-2")
					li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") Instagram]
					li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") Twitter]
					li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") LinkedIn]
	.subfooter-container(class="px-4 lg:px-16 text-white flex")
		.copyright(class="text-zinc-500 text-sm me-auto") © 2025, Stained Fruit LLC
		ul(class="text-zinc-500 text-sm flex flex-wrap gap-2")
			li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") Privacy Policy]
			li #[NuxtLink(to="/" class="hover:underline hover:text-black duration-300") Terms of Service]
</template>