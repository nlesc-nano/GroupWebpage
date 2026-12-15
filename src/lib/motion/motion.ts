import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

// The site's arrival curve, cubic-bezier(0.16, 1, 0.3, 1), as a GSAP ease.
const ARRIVE = 'expo.out';
const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/**
 * Scroll motion for a page. Everything is visible in the markup; this only sets starting states for
 * content that is still below the fold, so a failed script leaves a complete, static page, and
 * nothing already on screen ever disappears to be animated back in.
 *
 * Setup waits two frames after mount, so a page transition can capture and start gliding the new page
 * before the measuring work (one trigger per list item) runs.
 *
 * Hooks, by data attribute:
 *   data-split   heading lines rise out of a mask
 *   data-rise    the element rises and fades in
 *   data-stagger the element's children arrive one after another, as a list
 *   data-count   a number counts up from zero (value in the attribute)
 *   data-scrub   an image settles from a slight zoom as it scrolls through (phones)
 */
export function initMotion(root: HTMLElement): () => void {
	let stop = () => {};
	let cancelled = false;
	let second = 0;
	const first = requestAnimationFrame(() => {
		second = requestAnimationFrame(() => {
			if (!cancelled) stop = setUpMotion(root);
		});
	});
	return () => {
		cancelled = true;
		cancelAnimationFrame(first);
		cancelAnimationFrame(second);
		stop();
	};
}

const belowFold = (element: Element) => element.getBoundingClientRect().top > innerHeight;

function setUpMotion(root: HTMLElement): () => void {
	const mm = gsap.matchMedia();
	document.documentElement.classList.add('motion-ready');

	mm.add(MOTION_OK, () => {
		for (const heading of root.querySelectorAll<HTMLElement>('[data-split]')) {
			if (!belowFold(heading)) continue;
			SplitText.create(heading, {
				type: 'lines',
				mask: 'lines',
				linesClass: 'split-line',
				autoSplit: true,
				onSplit: (self) =>
					gsap.from(self.lines, {
						yPercent: 105,
						duration: 1.1,
						ease: ARRIVE,
						stagger: 0.09,
						scrollTrigger: { trigger: heading, start: 'top 88%', once: true }
					})
			});
		}

		for (const element of root.querySelectorAll<HTMLElement>('[data-rise]')) {
			if (!belowFold(element)) continue;
			gsap.from(element, {
				y: 28,
				autoAlpha: 0,
				duration: 1,
				ease: ARRIVE,
				delay: Number(element.dataset.rise) || 0,
				scrollTrigger: { trigger: element, start: 'top 90%', once: true }
			});
		}

		for (const list of root.querySelectorAll<HTMLElement>('[data-stagger]')) {
			const items = (Array.from(list.children) as HTMLElement[]).filter(belowFold);
			if (items.length === 0) continue;
			gsap.set(items, { y: 34, autoAlpha: 0 });
			ScrollTrigger.batch(items, {
				start: 'top 92%',
				once: true,
				onEnter: (batch) =>
					gsap.to(batch, {
						y: 0,
						autoAlpha: 1,
						duration: 0.9,
						ease: ARRIVE,
						// A list arrives as a list, but never makes anyone wait: the cascade is capped.
						stagger: { each: 0.07, amount: Math.min(0.5, batch.length * 0.07) },
						overwrite: true
					})
			});
		}

		// On first load the counters start hidden (CSS) and count from zero. Arriving by navigation they
		// are already showing their totals, so the ones on screen keep them rather than dropping to zero.
		const arrived = document.documentElement.classList.contains('navigated');
		const counters = Array.from(root.querySelectorAll<HTMLElement>('[data-count]')).filter(
			(counter) => !arrived || belowFold(counter)
		);
		for (const counter of counters) {
			const end = Number(counter.dataset.count);
			const state = { value: 0 };
			counter.textContent = '0';
			gsap.to(state, {
				value: end,
				duration: 1.8,
				ease: 'power3.out',
				delay: Number(counter.dataset.countDelay) || 0,
				onUpdate: () => {
					counter.textContent = String(Math.round(state.value));
				},
				scrollTrigger: { trigger: counter, start: 'top bottom', once: true }
			});
		}

		return () => {
			for (const counter of counters) counter.textContent = counter.dataset.count ?? '';
		};
	});

	mm.add(`${MOTION_OK} and (max-width: 979px)`, () => {
		for (const image of root.querySelectorAll<HTMLElement>('[data-scrub]')) {
			gsap.fromTo(
				image,
				{ scale: 1.14 },
				{
					scale: 1,
					ease: 'none',
					scrollTrigger: { trigger: image, start: 'top bottom', end: 'center 40%', scrub: 0.6 }
				}
			);
		}
	});

	// Re-measure once the web fonts have settled the layout.
	document.fonts?.ready.then(() => ScrollTrigger.refresh());

	return () => {
		mm.revert();
		document.documentElement.classList.remove('motion-ready');
	};
}

/**
 * The research story on wide screens: the figure stays pinned beside the text, and each direction's
 * plate is acquired in turn (a scan wipes the new plate in) as its text reaches the middle of the view.
 */
export function initResearchStage(studies: HTMLElement): () => void {
	const mm = gsap.matchMedia();

	mm.add('(min-width: 980px)', () => {
		const stage = studies.querySelector<HTMLElement>('.stage');
		const plates = Array.from(studies.querySelectorAll<HTMLElement>('.stage-plate'));
		const ticks = Array.from(studies.querySelectorAll<HTMLElement>('.stage-tick'));
		const articles = Array.from(studies.querySelectorAll<HTMLElement>('[data-study]'));
		if (!stage || plates.length === 0) return;

		studies.classList.add('has-stage');
		let current = -1;

		const show = (next: number) => {
			if (next === current) return;
			for (const plate of plates) {
				const index = Number(plate.dataset.index);
				plate.dataset.state = index === next ? 'active' : index === current ? 'prev' : '';
			}
			ticks.forEach((tick, index) => tick.classList.toggle('is-active', index === next));
			articles.forEach((article, index) => article.classList.toggle('is-active', index === next));
			stage.classList.remove('scanning');
			void stage.offsetWidth; // restart the scan line for the new plate
			stage.classList.add('scanning');
			current = next;
		};

		show(0);
		const triggers = articles.map((article, index) =>
			ScrollTrigger.create({
				trigger: article,
				start: 'top 58%',
				end: 'bottom 58%',
				onToggle: (self) => {
					if (self.isActive) show(index);
				}
			})
		);

		return () => {
			for (const trigger of triggers) trigger.kill();
			studies.classList.remove('has-stage');
			for (const plate of plates) plate.dataset.state = '';
			for (const article of articles) article.classList.remove('is-active');
		};
	});

	return () => mm.revert();
}
