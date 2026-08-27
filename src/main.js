import "./style.css"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollSmoother } from "gsap/ScrollSmoother"

gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

if (ScrollTrigger.isTouch !== 1) {
	ScrollSmoother.create({
		wrapper: ".wrapper",
		content: ".content",
		smooth: 1.5,
		effects: true,
	})

	gsap.fromTo(".hero", {
		opacity: 1,
	}, {
		opacity: 0,
		scrollTrigger: {
			trigger: ".hero",
			start: "center",
			// end: "+=700",
			scrub: true,
			// markers: true
		}
	})

	const itemsL = gsap.utils.toArray(".gallery__left .gallery__item")
	const itemsR = gsap.utils.toArray(".gallery__right .gallery__item")

	itemsL.forEach(item => {
		gsap.fromTo(item, {
			opacity: 0,
			x: -50,
			y: 50,
		}, {
			opacity: 1,
			x: 0,
			y: 0,
			scrollTrigger: {
				trigger: item,
				start: "top bottom",
				end: "+=450",
				scrub: true,
				// markers: true
			}
		})
	})

	itemsR.forEach(item => {
		gsap.fromTo(item, {
			opacity: 0,
			x: 50,
		}, {
			opacity: 1,
			x: 0,
			scrollTrigger: {
				trigger: item,
				start: "top bottom",
				end: "+=500",
				scrub: true,
				// markers: true
			}
		})
	})
}

