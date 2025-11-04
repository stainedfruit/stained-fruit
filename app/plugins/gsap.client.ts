import { gsap } from "gsap"
import { ScrollTrigger, SplitText, MotionPathPlugin } from "gsap/all"

export default defineNuxtPlugin((nuxtApp) => {
	gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin)

	nuxtApp.provide('gsap', gsap)
	nuxtApp.provide('ScrollTrigger', ScrollTrigger)
	nuxtApp.provide('SplitText', SplitText)
})