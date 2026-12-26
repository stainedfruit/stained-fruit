import { animateHeadline, type HeadlineAnimation } from './headline-animation'

type Gsap = typeof import('gsap')['gsap']
type SplitTextType = typeof import('gsap/all')['SplitText']
type Timeline = ReturnType<Gsap['timeline']>

interface AboutAnimationDeps {
	gsap: Gsap
	SplitText: SplitTextType
	headline: HTMLElement | null
	intro: HTMLElement | null
	filterDefs: SVGSVGElement | null
	fontsReady: Promise<unknown>
}

export interface PageAnimation {
	destroy: () => void
}

interface HeroTextTimeline {
	timeline: Timeline
	animations: HeadlineAnimation[]
}

const CLIP_HIDDEN_CLASS = '[clip-path:inset(0_0_100%_0)]'
const REVEAL_START = 'top 85%'
const HERO_BG_DURATION = 0.9
const REVEAL_CLIP_DURATION = 1
const HERO_TEXT_OFFSET = -1
const REVEAL_DURATION = 0.7
const REVEAL_STAGGER = 0.12
const REVEAL_ITEM_GAP = 0.08
const REVEAL_OFFSET = 40
const EASE_OUT = 'power3.out'
const HERO_BG_EASE = 'power3.inOut'

const showHeroText = (headline: HTMLElement | null, intro: HTMLElement | null): void => {
	headline?.classList.remove('opacity-0')
	intro?.classList.remove('opacity-0')
}

const buildHeroTextTimeline = ({
	gsap,
	SplitText,
	headline,
	intro,
	filterDefs,
}: AboutAnimationDeps): HeroTextTimeline => {
	const timeline = gsap.timeline()
	const animations: HeadlineAnimation[] = []

	const addText = (element: HTMLElement | null, idPrefix: string): void => {
		if (!element || !filterDefs) return
		element.classList.remove('opacity-0')
		const animation = animateHeadline(element, filterDefs, { gsap, SplitText, idPrefix })
		timeline.add(animation.timeline)
		animations.push(animation)
	}

	addText(headline, 'about-headline-blur')
	addText(intro, 'about-intro-blur')

	return { timeline, animations }
}

export const animateAboutPage = (root: HTMLElement, deps: AboutAnimationDeps): PageAnimation => {
	const { gsap } = deps
	const heroBg = root.querySelector<HTMLElement>('[data-hero-bg]')
	const reveals = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
	const clips = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal-clip]'))

	const clearInitialState = (): void => {
		heroBg?.classList.remove(CLIP_HIDDEN_CLASS)
		clips.forEach((clip) => clip.classList.remove(CLIP_HIDDEN_CLASS))
	}

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !heroBg) {
		clearInitialState()
		showHeroText(deps.headline, deps.intro)
		return { destroy: () => {} }
	}

	let isDestroyed = false
	let heroText: HeroTextTimeline | null = null

	const ctx = gsap.context(() => {
		const heroTimeline = gsap.timeline()
		heroTimeline.fromTo(
			heroBg,
			{ clipPath: 'inset(0% 0% 100% 0%)' },
			{
				clipPath: 'inset(0% 0% 0% 0%)',
				duration: HERO_BG_DURATION,
				ease: HERO_BG_EASE,
			},
			0
		)

		const textStartAt = Math.max(0, HERO_BG_DURATION + HERO_TEXT_OFFSET)
		deps.fontsReady.then(() => {
			if (isDestroyed) return
			heroText = buildHeroTextTimeline(deps)
			heroTimeline.add(heroText.timeline, Math.max(textStartAt, heroTimeline.time()))
		})

		reveals.forEach((section) => {
			const items = Array.from(section.querySelectorAll<HTMLElement>('[data-reveal-item]'))
			const targets = items.length ? items : [section]

			const timeline = gsap.timeline({
				scrollTrigger: {
					trigger: section,
					start: REVEAL_START,
					once: true,
				},
			})

			targets.forEach((target, index) => {
				const startAt = index * (REVEAL_STAGGER + REVEAL_ITEM_GAP)
				timeline.fromTo(
					target,
					{ opacity: 0, y: REVEAL_OFFSET },
					{
						opacity: 1,
						y: 0,
						duration: REVEAL_DURATION,
						ease: EASE_OUT,
						clearProps: 'opacity,transform',
					},
					startAt
				)

				const clip = target.matches('[data-reveal-clip]')
					? target
					: target.querySelector<HTMLElement>('[data-reveal-clip]')
				if (!clip) return

				timeline.fromTo(
					clip,
					{ clipPath: 'inset(0% 0% 100% 0%)' },
					{
						clipPath: 'inset(0% 0% 0% 0%)',
						duration: REVEAL_CLIP_DURATION,
						ease: HERO_BG_EASE,
						clearProps: 'clipPath',
					},
					startAt
				)
			})
		})
	}, root)

	clearInitialState()

	return {
		destroy: () => {
			isDestroyed = true
			heroText?.animations.forEach((animation) => animation.destroy())
			heroText?.timeline.kill()
			ctx.revert()
		},
	}
}
