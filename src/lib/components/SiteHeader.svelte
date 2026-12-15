<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve, asset } from '$app/paths';
	import { navigating } from '$app/state';
	import { group } from '#lib/content/site.ts';
	import ThemeToggle from './ThemeToggle.svelte';

	let { currentPage = 'home' }: { currentPage?: 'home' | 'publications' } = $props();
	let menuOpen = $state(false);
	// The section of the home page that is under the middle of the screen.
	let currentSection = $state('');

	const home = resolve('/');
	const navItems = [
		{ href: `${home}#research`, label: 'Research', section: 'research' },
		{ href: `${home}#software`, label: 'Software', section: 'software' },
		{ href: `${home}#people`, label: 'People', section: 'people' },
		{ href: resolve('publications/'), label: 'Publications', page: 'publications' },
		{ href: `${home}#contact`, label: 'Contact', section: 'contact' }
	];

	function closeMenu() {
		menuOpen = false;
	}

	// While a page change is under way, the destination is lit at once, so a click answers before the
	// next page has been built.
	const pending = $derived(navigating.to?.url ?? null);

	function isCurrent(item: (typeof navItems)[number]) {
		if (pending && pending.pathname !== window.location.pathname) {
			return item.page
				? pending.pathname.endsWith(`/${item.page}/`)
				: pending.pathname === home && pending.hash === `#${item.section}`;
		}
		if (item.page) return item.page === currentPage;
		return currentPage === 'home' && item.section === currentSection;
	}

	let progress: HTMLElement;

	// The reading-progress line: painted once a frame at most, and only while the page scrolls.
	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let frame = 0;
		const paint = () => {
			frame = 0;
			const room = document.documentElement.scrollHeight - innerHeight;
			progress.style.transform = `scaleX(${room > 0 ? Math.min(1, scrollY / room) : 0})`;
		};
		const ask = () => {
			if (!frame) frame = requestAnimationFrame(paint);
		};
		progress.classList.add('is-live');
		paint();
		addEventListener('scroll', ask, { passive: true });
		addEventListener('resize', ask);
		return () => {
			cancelAnimationFrame(frame);
			removeEventListener('scroll', ask);
			removeEventListener('resize', ask);
		};
	});

	onMount(() => {
		if (currentPage !== 'home' || typeof IntersectionObserver === 'undefined') return;

		const sections = navItems
			.map((item) => (item.section ? document.getElementById(item.section) : null))
			.filter((element): element is HTMLElement => element !== null);

		// A thin band across the middle of the screen decides which section is current.
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					entry.target.classList.toggle('is-current', entry.isIntersecting);
					if (entry.isIntersecting) currentSection = entry.target.id;
					else if (currentSection === entry.target.id) currentSection = '';
				}
			},
			{ rootMargin: '-45% 0px -54% 0px' }
		);

		for (const section of sections) observer.observe(section);
		return () => observer.disconnect();
	});
</script>

<svelte:window onkeydown={(event) => event.key === 'Escape' && closeMenu()} />

<header class="site-header">
	<span class="progress" aria-hidden="true" bind:this={progress}></span>
	<a class="brand" href={home} aria-label="{group.name} home" onclick={closeMenu}>
		<img class="brand-logo light" src={asset(group.logo)} alt="" width="611" height="148" />
		<img class="brand-logo dark" src={asset(group.logoDark)} alt="" width="611" height="148" />
	</a>

	<button
		class="menu-toggle"
		type="button"
		onclick={() => (menuOpen = !menuOpen)}
		aria-expanded={menuOpen}
		aria-controls="site-navigation"
		aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
	>
		<span></span>
		<span></span>
	</button>

	<nav
		class:open={menuOpen}
		class:switching={pending !== null}
		id="site-navigation"
		aria-label="Primary navigation"
	>
		{#each navItems as item}
			<a
				href={item.href}
				class:current={isCurrent(item)}
				aria-current={item.page && item.page === currentPage
					? 'page'
					: isCurrent(item)
						? 'location'
						: undefined}
				onclick={closeMenu}
				data-sveltekit-preload-code={item.page ? 'viewport' : undefined}
			>
				{item.label}
			</a>
		{/each}
		<ThemeToggle />
	</nav>
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 20;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 24px;
		height: 72px;
		padding: 0 var(--gutter);
		border-bottom: 1px solid var(--rule);
		background: var(--paper);
		view-transition-name: site-header;
	}

	/* How far down the page the reader is: an orange line along the top edge. */
	.progress {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 3px;
		background: var(--signal);
		transform: scaleX(0);
		transform-origin: left;
		visibility: hidden;
		pointer-events: none;
	}

	.progress:global(.is-live) {
		visibility: visible;
	}

	.brand {
		display: inline-flex;
		flex: 0 0 auto;
	}

	.brand-logo {
		display: block;
		width: auto;
		height: 48px;
	}

	/* The dark theme uses the same mark with its navy drawn light; the orange is unchanged. */
	.brand-logo.dark,
	:global([data-theme='dark']) .brand-logo.light {
		display: none;
	}

	:global([data-theme='dark']) .brand-logo.dark {
		display: block;
	}

	nav {
		display: flex;
		align-items: stretch;
		align-self: stretch;
		gap: clamp(18px, 2.4vw, 36px);
	}

	nav a {
		position: relative;
		display: flex;
		align-items: center;
		color: var(--ink-2);
		font-size: 1.0625rem;
		font-weight: 600;
		text-decoration: none;
		transition: color 180ms var(--ease-out);
	}

	/* The current section is lit: an orange rule along the header's bottom edge. */
	nav a::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: -1px;
		height: 3px;
		background: var(--signal);
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 320ms var(--ease-out);
	}

	nav a:hover {
		color: var(--ink);
	}

	nav a.current {
		color: var(--ink);
	}

	nav a.current::after {
		transform: scaleX(1);
	}

	/* A page change freezes the screen while the next page is built, so the destination lights at once. */
	nav.switching a,
	nav.switching a::after {
		transition: none;
	}

	.menu-toggle {
		display: none;
		width: 48px;
		height: 48px;
		place-content: center;
		gap: 7px;
		border: 1px solid var(--rule-2);
		border-radius: 2px;
		background: transparent;
		cursor: pointer;
	}

	.menu-toggle span {
		display: block;
		width: 20px;
		height: 2px;
		background: var(--ink);
		transition: transform 200ms var(--ease-out);
	}

	.menu-toggle[aria-expanded='true'] span:first-child {
		transform: translateY(4.5px) rotate(45deg);
	}

	.menu-toggle[aria-expanded='true'] span:last-child {
		transform: translateY(-4.5px) rotate(-45deg);
	}

	@media (max-width: 860px) {
		.site-header {
			height: 64px;
		}

		.brand-logo {
			height: 40px;
		}

		.menu-toggle {
			display: grid;
		}

		nav {
			position: absolute;
			top: 100%;
			left: 0;
			display: none;
			width: 100%;
			flex-direction: column;
			gap: 0;
			padding: 8px var(--gutter) 20px;
			border-bottom: 1px solid var(--rule);
			background: var(--paper);
			box-shadow: 0 18px 30px -18px var(--menu-shadow);
		}

		nav.open {
			display: flex;
		}

		nav a {
			min-height: 52px;
			border-bottom: 1px solid var(--rule);
			font-size: 1.125rem;
		}

		nav a::after {
			top: 14px;
			bottom: 14px;
			left: -14px;
			right: auto;
			width: 3px;
			height: auto;
			transform: scaleY(0);
		}

		nav a.current::after {
			transform: scaleY(1);
		}
	}
</style>
