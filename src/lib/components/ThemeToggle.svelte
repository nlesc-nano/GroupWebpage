<script lang="ts">
	import { onMount } from 'svelte';

	// app.html sets data-theme before the first paint (the stored choice, else the system's); this
	// switch changes it and remembers the choice. The icon shows the theme it switches to.
	let dark = $state(false);

	const themeColor = { light: '#f6f7f8', dark: '#1a1d21' };

	function stored(): string | null {
		try {
			return localStorage.getItem('theme');
		} catch {
			return null;
		}
	}

	function apply(next: boolean) {
		document.documentElement.dataset.theme = next ? 'dark' : 'light';
		document
			.querySelector('meta[name="theme-color"]')
			?.setAttribute('content', next ? themeColor.dark : themeColor.light);
		dark = next;
	}

	onMount(() => {
		dark = document.documentElement.dataset.theme === 'dark';
		// Until the visitor picks one, the page follows the system setting as it changes.
		const system = matchMedia('(prefers-color-scheme: dark)');
		const follow = (event: MediaQueryListEvent) => {
			if (!stored()) apply(event.matches);
		};
		system.addEventListener('change', follow);
		return () => system.removeEventListener('change', follow);
	});

	function toggle(event: MouseEvent) {
		const next = !dark;
		try {
			localStorage.setItem('theme', next ? 'dark' : 'light');
		} catch {
			// Private modes may refuse storage; the switch still works for this visit.
		}

		const root = document.documentElement;
		root.classList.add('theme-switching');
		const done = () => root.classList.remove('theme-switching');

		if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
			apply(next);
			requestAnimationFrame(() => requestAnimationFrame(done));
			return;
		}

		// The new palette spreads out from the switch until it covers the screen.
		const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
		const x = box.left + box.width / 2;
		const y = box.top + box.height / 2;
		const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
		const transition = document.startViewTransition(() => apply(next));
		transition.ready
			.then(() => {
				root.animate(
					{ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
					{
						duration: 650,
						easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
						pseudoElement: '::view-transition-new(root)'
					}
				);
			})
			.catch(() => {});
		transition.finished.finally(done);
		// A hidden tab may never finish the transition; colour transitions must not stay off.
		setTimeout(done, 1500);
	}
</script>

<button
	class="theme-toggle"
	type="button"
	onclick={toggle}
	aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
	title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
>
	<svg class="moon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z" />
	</svg>
	<svg class="sun" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<circle cx="10" cy="10" r="3.4" />
		<path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4" />
	</svg>
	<span class="label" aria-hidden="true">{dark ? 'Light theme' : 'Dark theme'}</span>
</button>

<style>
	.theme-toggle {
		display: inline-grid;
		flex: none;
		width: 40px;
		height: 40px;
		place-items: center;
		align-self: center;
		padding: 0;
		border: 1px solid var(--rule);
		border-radius: 2px;
		background: transparent;
		color: var(--ink-2);
		cursor: pointer;
		transition:
			color 180ms var(--ease-out),
			border-color 180ms var(--ease-out);
	}

	.theme-toggle:hover {
		border-color: var(--rule-2);
		color: var(--ink);
	}

	svg {
		grid-area: 1 / 1;
		width: 20px;
		height: 20px;
	}

	/* Which icon shows follows the attribute app.html sets, so it is right from the first paint. */
	.sun,
	:global([data-theme='dark']) .moon {
		display: none;
	}

	:global([data-theme='dark']) .sun {
		display: block;
	}

	.label {
		display: none;
	}

	/* In the phone menu the switch is a full row with its name. */
	@media (max-width: 860px) {
		.theme-toggle {
			display: flex;
			width: 100%;
			height: auto;
			min-height: 52px;
			gap: 12px;
			justify-content: flex-start;
			border: 0;
			font: inherit;
			font-size: 1.125rem;
			font-weight: 600;
		}

		.label {
			display: inline;
		}
	}
</style>
