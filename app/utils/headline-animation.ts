type Gsap = typeof import('gsap')['gsap']
type SplitTextType = typeof import('gsap/all')['SplitText']

const SVG_NS = 'http://www.w3.org/2000/svg'
const LINE_STAGGER = 0.15
const DURATION = 0.8
const EASE = 'power3.out'
const SLIDE_EM = 2.8
const BLUR_X_EM = 0.9
const BLUR_Y_EM = 0.12
const SCALE_START = 2.35
const ROTATE_Y_START = 90
const PERSPECTIVE = 700

interface HeadlineAnimationDeps {
	gsap: Gsap
	SplitText: SplitTextType
	idPrefix?: string
	onComplete?: () => void
}

export interface HeadlineAnimation {
	timeline: ReturnType<Gsap['timeline']>
	destroy: () => void
}

const createMotionBlurFilter = (
	container: SVGSVGElement,
	id: string,
	blurX: number,
	blurY: number
): SVGFEGaussianBlurElement => {
	const filter = document.createElementNS(SVG_NS, 'filter')
	filter.setAttribute('id', id)
	filter.setAttribute('x', '-10%')
	filter.setAttribute('y', '-10%')
	filter.setAttribute('width', '300%')
	filter.setAttribute('height', '400%')
	filter.setAttribute('color-interpolation-filters', 'sRGB')

	const blur = document.createElementNS(SVG_NS, 'feGaussianBlur')
	blur.setAttribute('stdDeviation', `${blurX} ${blurY}`)
	filter.appendChild(blur)
	container.appendChild(filter)

	return blur
}

/**
 * Splits a headline into lines and animates each line in from the left
 * with a perspective tilt, scale-down and horizontal motion blur.
 */
export const animateHeadline = (
	target: HTMLElement,
	filterDefs: SVGSVGElement,
	{ gsap, SplitText, idPrefix = 'headline-blur', onComplete }: HeadlineAnimationDeps
): HeadlineAnimation => {
	const split = SplitText.create(target, { type: 'lines' })
	const lines = split.lines as HTMLElement[]
	const filters: SVGFilterElement[] = []

	const fontSize = parseFloat(getComputedStyle(target).fontSize)
	const slide = fontSize * SLIDE_EM
	const blurX = fontSize * BLUR_X_EM
	const blurY = fontSize * BLUR_Y_EM

	const timeline = gsap.timeline({
		onComplete: () => {
			lines.forEach((line) => {
				line.style.filter = ''
			})
			filters.forEach((filter) => filter.remove())
			onComplete?.()
		},
	})

	lines.forEach((line, index) => {
		const filterId = `${idPrefix}-${index}`
		const blur = createMotionBlurFilter(filterDefs, filterId, blurX, blurY)
		if (blur.parentElement) filters.push(blur.parentElement as SVGFilterElement)
		const startAt = index * LINE_STAGGER

		line.style.filter = `url(#${filterId})`
		timeline.fromTo(
			line,
			{ opacity: 0, x: -slide, scale: SCALE_START, rotationY: ROTATE_Y_START, transformPerspective: PERSPECTIVE },
			{
				opacity: 1,
				x: 0,
				scale: 1,
				rotationY: 0,
				duration: DURATION,
				ease: EASE,
				clearProps: 'opacity,transform',
			},
			startAt
		)
		timeline.to(blur, { attr: { stdDeviation: '0 0' }, duration: DURATION, ease: EASE }, startAt)
	})

	return {
		timeline,
		destroy: () => {
			timeline.kill()
			split.revert()
			filters.forEach((filter) => filter.remove())
		},
	}
}
