const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * The hero dot as a turntable: a Kristyx ray-traced spin (one turn per loop) that replaces the still
 * once it can play. The still stays for reduced motion, data saver, and until the movie is ready.
 * Drag across the dot, or use the arrow keys when it has focus, to turn it by hand.
 */
export function turntable(figure: HTMLElement) {
	const video = figure.querySelector('video');
	const hint = figure.querySelector<HTMLElement>('.turn-hint');
	const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
	if (!video || reducedMotion() || connection?.saveData) return;

	let ready = false;
	let live = false;
	let visible = true;
	let dragging = false;
	let startX = 0;
	let startTime = 0;
	let pending: number | null = null;
	let frame = 0;
	let resumeTimer = 0;
	let idleHandle = 0;

	const play = () => {
		if (live && visible && !dragging && !document.hidden) video.play().catch(() => {});
	};

	const load = () => {
		for (const source of video.querySelectorAll('source')) {
			if (source.dataset.src) source.src = source.dataset.src;
		}
		video.load();
	};

	// Fetch the movie only after the page itself has loaded, when the browser has a quiet moment.
	const begin = () => {
		idleHandle =
			typeof requestIdleCallback === 'function'
				? requestIdleCallback(load, { timeout: 2500 })
				: window.setTimeout(load, 1200);
	};
	if (document.readyState === 'complete') begin();
	else addEventListener('load', begin, { once: true });

	// The movie's first frame is the still. Once the still has come into focus, the paused movie fades in
	// over it (no visible change), the still steps aside, and only then does the dot begin to turn.
	let handoff = 0;
	let destroyed = false;
	const onReady = async () => {
		if (ready) return;
		ready = true;
		const still = figure.querySelector('img');
		await Promise.all((still?.getAnimations() ?? []).map((animation) => animation.finished.catch(() => {})));
		if (destroyed) return;
		figure.classList.add('is-live');
		handoff = window.setTimeout(() => {
			live = true;
			figure.classList.add('can-turn');
			figure.tabIndex = 0;
			// Only now can the dot be turned, so only now is the hint announced.
			if (hint) {
				hint.removeAttribute('aria-hidden');
				figure.setAttribute('aria-describedby', hint.id);
			}
			play();
		}, 800);
	};

	video.addEventListener('canplaythrough', onReady);

	const observer = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		if (visible) play();
		else video.pause();
	});
	observer.observe(figure);

	const onVisibility = () => (document.hidden ? video.pause() : play());
	document.addEventListener('visibilitychange', onVisibility);

	const wrap = (time: number) => {
		const duration = video.duration || 1;
		return ((time % duration) + duration) % duration;
	};

	// Seek at most once a frame, to the latest requested time.
	const seek = (time: number) => {
		pending = wrap(time);
		if (frame) return;
		frame = requestAnimationFrame(() => {
			frame = 0;
			if (pending !== null) video.currentTime = pending;
			pending = null;
		});
	};

	const onPointerDown = (event: PointerEvent) => {
		if (!live || event.button !== 0) return;
		dragging = true;
		startX = event.clientX;
		startTime = video.currentTime;
		video.pause();
		figure.setPointerCapture(event.pointerId);
		figure.classList.add('is-dragging');
	};

	// A sweep across the full width of the dot turns it half a revolution.
	const onPointerMove = (event: PointerEvent) => {
		if (!dragging) return;
		const turns = ((event.clientX - startX) / figure.clientWidth) * 0.5;
		seek(startTime + turns * video.duration);
	};

	const onPointerUp = () => {
		if (!dragging) return;
		dragging = false;
		figure.classList.remove('is-dragging');
		play();
	};

	const onKeyDown = (event: KeyboardEvent) => {
		if (!live || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
		event.preventDefault();
		video.pause();
		const step = video.duration / 24; // 15 degrees
		seek(video.currentTime + (event.key === 'ArrowRight' ? step : -step));
		clearTimeout(resumeTimer);
		resumeTimer = window.setTimeout(play, 1600);
	};

	figure.addEventListener('pointerdown', onPointerDown);
	figure.addEventListener('pointermove', onPointerMove);
	figure.addEventListener('pointerup', onPointerUp);
	figure.addEventListener('pointercancel', onPointerUp);
	figure.addEventListener('lostpointercapture', onPointerUp);
	figure.addEventListener('keydown', onKeyDown);

	return {
		destroy() {
			destroyed = true;
			removeEventListener('load', begin);
			if (typeof cancelIdleCallback === 'function') cancelIdleCallback(idleHandle);
			clearTimeout(idleHandle);
			clearTimeout(resumeTimer);
			cancelAnimationFrame(frame);
			observer.disconnect();
			document.removeEventListener('visibilitychange', onVisibility);
			video.removeEventListener('canplaythrough', onReady);
			figure.removeEventListener('pointerdown', onPointerDown);
			figure.removeEventListener('pointermove', onPointerMove);
			figure.removeEventListener('pointerup', onPointerUp);
			figure.removeEventListener('pointercancel', onPointerUp);
			figure.removeEventListener('lostpointercapture', onPointerUp);
			figure.removeEventListener('keydown', onKeyDown);
			figure.removeAttribute('tabindex');
			figure.removeAttribute('aria-describedby');
			clearTimeout(handoff);
			hint?.setAttribute('aria-hidden', 'true');
			video.pause();
		}
	};
}

/**
 * The beam follows the pointer across the imaging field: the lattice fringes brighten in a soft
 * spot under it. Fine pointers only; at rest the spot sits on the specimen.
 */
export function beamLight(field: HTMLElement) {
	if (reducedMotion() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

	let rect = field.getBoundingClientRect();
	const rest = () => ({ x: rect.width * 0.72, y: rect.height * 0.52 });
	let { x, y } = rest();
	let target = { x, y };
	let frame = 0;

	const paint = () => {
		x += (target.x - x) * 0.14;
		y += (target.y - y) * 0.14;
		field.style.setProperty('--mx', `${x.toFixed(1)}px`);
		field.style.setProperty('--my', `${y.toFixed(1)}px`);
		frame = Math.abs(target.x - x) + Math.abs(target.y - y) > 0.5 ? requestAnimationFrame(paint) : 0;
	};
	const ask = () => {
		if (!frame) frame = requestAnimationFrame(paint);
	};

	const onMove = (event: PointerEvent) => {
		target = { x: event.clientX - rect.left, y: event.clientY - rect.top };
		ask();
	};
	const onEnter = () => {
		rect = field.getBoundingClientRect();
		field.classList.add('is-lit');
	};
	const onLeave = () => {
		target = rest();
		ask();
	};
	const onResize = () => {
		rect = field.getBoundingClientRect();
	};

	field.style.setProperty('--mx', `${x}px`);
	field.style.setProperty('--my', `${y}px`);
	field.classList.add('is-lit');
	field.addEventListener('pointerenter', onEnter);
	field.addEventListener('pointermove', onMove);
	field.addEventListener('pointerleave', onLeave);
	addEventListener('resize', onResize);
	addEventListener('scroll', onResize, { passive: true });

	return {
		destroy() {
			cancelAnimationFrame(frame);
			field.removeEventListener('pointerenter', onEnter);
			field.removeEventListener('pointermove', onMove);
			field.removeEventListener('pointerleave', onLeave);
			removeEventListener('resize', onResize);
			removeEventListener('scroll', onResize);
		}
	};
}
