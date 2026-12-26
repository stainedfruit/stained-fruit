import type { Ref } from 'vue'

/** Row track height — keep in sync with `auto-rows-[4px]` on the grid. */
const ROW_UNIT_PX = 4
const MIN_SPAN = 1

/**
 * JS masonry that preserves row order: items stay in DOM order inside a CSS
 * grid and each gets a `grid-row-end: span N` computed from its height.
 * The grid must define a fixed `auto-rows` track; column count and gaps come
 * from the grid's own Tailwind classes.
 */
export default function useMasonry(
	container: Ref<HTMLElement | null>,
	source: () => readonly unknown[]
): { spans: Ref<number[]> } {
	const spans = ref<number[]>([])
	let resizeObserver: ResizeObserver | null = null

	const measure = (): void => {
		const grid = container.value
		if (!grid) return

		const rowGap = parseFloat(getComputedStyle(grid).rowGap) || 0
		const rowStride = ROW_UNIT_PX + rowGap
		const items = Array.from(grid.querySelectorAll<HTMLElement>('[data-masonry-item]'))
		const nextSpans = items.map((item) => {
			const height = item.getBoundingClientRect().height
			return Math.max(MIN_SPAN, Math.ceil((height + rowGap) / rowStride))
		})

		const isUnchanged =
			nextSpans.length === spans.value.length &&
			nextSpans.every((span, index) => span === spans.value[index])
		if (!isUnchanged) spans.value = nextSpans
	}

	const observeItems = (): void => {
		const grid = container.value
		if (!grid || !resizeObserver) return
		for (const item of Array.from(grid.querySelectorAll('[data-masonry-item]'))) {
			resizeObserver.observe(item)
		}
	}

	onMounted(() => {
		const grid = container.value
		if (!grid || typeof ResizeObserver === 'undefined') return

		resizeObserver = new ResizeObserver(measure)
		resizeObserver.observe(grid)
		observeItems()
		measure()
	})

	watch(
		source,
		async () => {
			await nextTick()
			observeItems()
			measure()
		},
		{ flush: 'post' }
	)

	onBeforeUnmount(() => {
		resizeObserver?.disconnect()
		resizeObserver = null
	})

	return { spans }
}
