<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve, asset } from '$app/paths';
	import { group } from '#lib/content/site.ts';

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

	function isCurrent(item: (typeof navItems)[number]) {
		if (item.page) return item.page === currentPage;
		return currentPage === 'home' && item.section === currentSection;
	}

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
	<a class="brand" href={home} aria-label="{group.name} home" onclick={closeMenu}>
		<img class="brand-logo" src={asset(group.logo)} alt="" width="611" height="148" />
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

	<nav class:open={menuOpen} id="site-navigation" aria-label="Primary navigation">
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
			>
				{item.label}
			</a>
		{/each}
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
			box-shadow: 0 18px 30px -18px rgba(18, 20, 23, 0.25);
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
