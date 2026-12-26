import type { TransitionProps } from 'vue'

const PAGE_FADE_DURATION = 0.35
const PAGE_FADE_EASE = 'power2.out'

export default function usePageTransition(): TransitionProps {
	const { $gsap } = useNuxtApp()

	return {
		name: 'page',
		mode: 'out-in',
		css: false,
		onEnter(el: Element, done: () => void): void {
			$gsap.killTweensOf(el)
			$gsap.fromTo(
				el,
				{ opacity: 0 },
				{ opacity: 1, duration: PAGE_FADE_DURATION, ease: PAGE_FADE_EASE, onComplete: done }
			)
		},
		onLeave(el: Element, done: () => void): void {
			$gsap.killTweensOf(el)
			$gsap.to(el, {
				opacity: 0,
				duration: PAGE_FADE_DURATION,
				ease: PAGE_FADE_EASE,
				onComplete: done,
			})
		},
	}
}
