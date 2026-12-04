import type Lenis from 'lenis'

type Gsap = typeof import('gsap')['gsap']
type ScrollTrigger = typeof import('gsap/all')['ScrollTrigger']
type SplitText = typeof import('gsap/all')['SplitText']

declare module '#app' {
	interface NuxtApp {
		$gsap: Gsap
		$ScrollTrigger: ScrollTrigger
		$SplitText: SplitText
		$lenis: Lenis
	}
}

declare module 'vue' {
	interface ComponentCustomProperties {
		$gsap: Gsap
	}
}

export {}
