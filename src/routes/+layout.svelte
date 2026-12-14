<script lang="ts">
	import { asset } from '$app/paths';
	import { page } from '$app/state';
	import { afterNavigate, onNavigate } from '$app/navigation';
	import { PUBLIC_SITE_URL } from '$app/env/public';
	import { group, profiles } from '#lib/content/site.ts';
	import '@fontsource-variable/atkinson-hyperlegible-next';
	import '@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css';
	import '@fontsource-variable/atkinson-hyperlegible-mono';
	import '../app.css';

	let { children } = $props();

	// Moving between pages, the new page rises over the old one (header stays put). After the first
	// navigation the pages skip their own arrival choreography: the glide is the arrival.
	onNavigate((navigation) => {
		if (navigation.from && navigation.from.url.pathname !== navigation.to?.url.pathname) {
			document.documentElement.classList.add('navigated');
			// Land on the linked section at once; the page glide is the movement.
			document.documentElement.style.scrollBehavior = 'auto';
		}
		if (!document.startViewTransition) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	afterNavigate(() => {
		document.documentElement.style.removeProperty('scroll-behavior');
	});

	const description =
		'InfanteLab develops computational nanochemistry, machine learning, atomistic simulation, and open scientific software for colloidal quantum dots.';
	const siteUrl = PUBLIC_SITE_URL;
	// A page can set its own title and description by returning `meta` from its load function.
	const title = $derived(page.data.meta?.title ?? group.name);
	const pageDescription = $derived(page.data.meta?.description ?? description);
	const canonicalUrl = $derived(siteUrl ? `${siteUrl}${page.url.pathname}` : undefined);
	// Link previews (LinkedIn, X, Slack...) need an absolute address and an opaque 1200 x 630 image.
	const socialImage = siteUrl ? `${siteUrl}/social-card.jpg` : asset('social-card.jpg');
	const socialImageAlt =
		'InfanteLab: the Computational and Predictive Nanochemistry Group, with a CdSe quantum dot rendered in Kristyx';
	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'ResearchOrganization',
		name: group.name,
		alternateName: group.shortName,
		description,
		email: group.email,
		address: {
			'@type': 'PostalAddress',
			streetAddress: group.address,
			addressLocality: 'Leioa',
			addressRegion: 'Bizkaia',
			postalCode: '48940',
			addressCountry: 'ES'
		},
		parentOrganization: {
			'@type': 'ResearchOrganization',
			name: 'BCMaterials'
		},
		sameAs: profiles.map((profile) => profile.href)
	};
	const structuredDataMarkup =
		`<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}<` +
		'/script>';
</script>

<svelte:head>
	<title>{title}</title>
	<link rel="icon" type="image/png" href={asset('logos/infantelab-favicon.png')} />
	<link rel="apple-touch-icon" href={asset('logos/infantelab-favicon.png')} />
	{#if canonicalUrl}
		<link rel="canonical" href={canonicalUrl} />
		<meta property="og:url" content={canonicalUrl} />
	{/if}
	<meta name="description" content={pageDescription} />
	<meta name="theme-color" content="#f6f7f8" />
	<meta name="robots" content="index, follow" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={group.shortName} />
	<meta property="og:locale" content="en_GB" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={pageDescription} />
	<meta property="og:image" content={socialImage} />
	<meta property="og:image:secure_url" content={socialImage} />
	<meta property="og:image:type" content="image/jpeg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={socialImageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={pageDescription} />
	<meta name="twitter:image" content={socialImage} />
	<meta name="twitter:image:alt" content={socialImageAlt} />
	{@html structuredDataMarkup}
</svelte:head>

<a class="skip-link" href="#main-content">Skip to main content</a>
{@render children()}
