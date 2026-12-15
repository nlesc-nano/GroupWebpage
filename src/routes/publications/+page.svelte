<script lang="ts">
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import { onMount } from 'svelte';
	import { initMotion } from '#lib/motion/motion.ts';
	import { group } from '#lib/content/site.ts';
	import rawPublications from '#lib/content/publications.json';
	import { formatVenue, type PublicationRecord } from '#lib/content/publicationTypes.ts';

	const publications = rawPublications as PublicationRecord[];
	const highlightedCount = publications.filter((publication) => publication.highlighted).length;
	const groupedPublications = Object.entries(
		publications.reduce<Record<string, PublicationRecord[]>>((groups, publication) => {
			const year = publication.year ? String(publication.year) : 'Undated';
			groups[year] = [...(groups[year] ?? []), publication];
			return groups;
		}, {})
	).sort(([left], [right]) => Number(right) - Number(left));

	const datedYears = publications.map((publication) => publication.year).filter((year): year is number => Boolean(year));
	const yearSpan = datedYears.length ? `${Math.min(...datedYears)}–${Math.max(...datedYears)}` : '';

	let main: HTMLElement;
	onMount(() => initMotion(main));

	function isIvan(author: string) {
		return author.toLowerCase().includes('infante, ivan');
	}
</script>

{#snippet arrow()}
	<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M5 3h8v8M13 3 3.5 12.5" />
	</svg>
{/snippet}

<SiteHeader currentPage="publications" />

<main id="main-content" bind:this={main}>
	<section class="page-hero on-field" aria-labelledby="page-title">
		<div class="hero-strip">
			<span>Publication record</span>
			<span class="data">{publications.length} records{#if yearSpan}{' · '}{yearSpan}{/if}</span>
		</div>
		<h1 id="page-title"><span class="word"><span>Publications</span></span></h1>
		<p class="intro">
			Ivan Infante's publication record, generated from his Scopus BibTeX export. Records are
			grouped by year and sorted newest first.
		</p>
	</section>

	<section class="caption" aria-label="Record summary">
		<dl class="readouts">
			<div>
				<dt>Total records</dt>
				<dd class="data">{publications.length}</dd>
			</div>
			<div>
				<dt>Highlighted on homepage</dt>
				<dd class="data">{highlightedCount}</dd>
			</div>
			<div>
				<dt>{group.shortName}</dt>
				<dd>{group.affiliation}</dd>
			</div>
		</dl>
		<nav class="year-index" aria-label="Jump to a year">
			{#each groupedPublications as [year]}
				<a class="data" href={`#year-${year}`}>{year}</a>
			{/each}
		</nav>
	</section>

	<section class="publication-years" aria-label="All publications">
		{#each groupedPublications as [year, yearPublications]}
			<section class="year-group" aria-labelledby={`year-${year}`}>
				<div class="year-heading" data-rise>
					<h2 id={`year-${year}`} class="data">{year}</h2>
					<span>{yearPublications.length} publications</span>
				</div>
				<ol class="publication-list" data-stagger>
					{#each yearPublications as publication}
						{@const venue = formatVenue(publication)}
						<li class="publication" class:highlighted={publication.highlighted}>
							<h3>{publication.title}</h3>
							<p class="authors">
								{#each publication.authors as author, index}
									<span class:ivan={isIvan(author)}>{author}</span>{#if index < publication.authors.length - 1}{', '}{/if}
								{/each}
							</p>
							<p class="venue">
								<span class="pub-type">{publication.type}</span>{#if venue}{' · '}<cite>{venue}</cite>{/if}
								{#if publication.highlighted}
									<strong class="flag"><span class="mark" aria-hidden="true"></span>Highlighted</strong>
								{/if}
							</p>
							{#if publication.doiUrl || publication.url}
								<div class="publication-actions">
									{#if publication.doiUrl}
										<a href={publication.doiUrl} target="_blank" rel="noreferrer">DOI {@render arrow()}</a>
									{/if}
									{#if publication.url}
										<a href={publication.url} target="_blank" rel="noreferrer">Scopus {@render arrow()}</a>
									{/if}
								</div>
							{/if}
						</li>
					{/each}
				</ol>
			</section>
		{/each}
	</section>
</main>

<SiteFooter currentPage="publications" />

<style>
	.page-hero {
		padding: 0 var(--gutter) clamp(44px, 6vw, 80px);
		background-color: var(--field);
		background-image: var(--fringes);
	}

	.hero-strip {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 6px 24px;
		margin-bottom: clamp(40px, 6vw, 80px);
		padding: 18px 0 14px;
		border-bottom: 1px solid var(--field-rule);
		color: var(--on-field-3);
		font-size: var(--small);
		font-weight: 600;
	}

	.hero-strip .data {
		color: var(--on-field-2);
	}

	h1 .word {
		display: inline-block;
		overflow: hidden;
		padding-bottom: 0.08em;
		margin-bottom: -0.08em;
		vertical-align: top;
	}

	h1 .word > span {
		display: inline-block;
	}

	:global(.motion:not(.navigated)) h1 .word > span {
		animation: word-rise 850ms var(--ease-out) both;
	}

	:global(.motion:not(.navigated)) .hero-strip > span,
	:global(.motion:not(.navigated)) .intro,
	:global(.motion:not(.navigated)) .caption > * {
		animation: rise 800ms var(--ease-out) both;
	}

	:global(.motion:not(.navigated)) .hero-strip > span {
		animation-delay: 120ms;
	}

	:global(.motion:not(.navigated)) .intro {
		animation-delay: 200ms;
	}

	:global(.motion:not(.navigated)) .caption > :nth-child(1) {
		animation-delay: 280ms;
	}

	:global(.motion:not(.navigated)) .caption > :nth-child(2) {
		animation-delay: 340ms;
	}

	@keyframes word-rise {
		from {
			transform: translateY(105%);
		}
	}

	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(22px);
		}
	}


	h1 {
		color: var(--on-field);
		font-size: var(--step-4);
		line-height: 1;
		letter-spacing: -0.025em;
	}

	.intro {
		max-width: 62ch;
		margin-top: 20px;
		color: var(--on-field-2);
		font-size: var(--step-1);
		line-height: 1.55;
	}

	.caption {
		display: grid;
		grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
		gap: clamp(28px, 5vw, 80px);
		align-items: start;
		padding: clamp(28px, 4vw, 48px) var(--gutter);
		border-bottom: 1px solid var(--rule);
		background: var(--surface);
	}

	.readouts {
		display: grid;
		border-top: 1px solid var(--ink);
	}

	.readouts div {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 24px;
		padding: 9px 0;
		border-bottom: 1px solid var(--rule);
	}

	.readouts dt {
		color: var(--ink-2);
		font-size: var(--small);
	}

	.readouts dd {
		color: var(--ink);
		font-weight: 700;
		text-align: right;
	}

	.readouts dd:not(.data) {
		max-width: 36ch;
		font-size: var(--small);
		line-height: 1.45;
	}

	.readouts dd.data {
		font-size: 1.125rem;
	}

	.year-index {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	.year-index a {
		display: inline-grid;
		min-width: 64px;
		min-height: 40px;
		place-items: center;
		padding: 0 10px;
		border: 1px solid var(--rule);
		border-radius: 2px;
		color: var(--ink);
		font-weight: 700;
		text-decoration: none;
		transition:
			border-color 160ms var(--ease-out),
			background-color 160ms var(--ease-out);
	}

	.year-index a:hover {
		border-color: var(--ink);
		background: var(--paper);
	}

	.publication-years {
		display: grid;
		gap: clamp(56px, 7vw, 96px);
		padding: clamp(56px, 7vw, 104px) var(--gutter);
	}

	.year-group {
		display: grid;
		grid-template-columns: var(--rail) minmax(0, 1fr);
		gap: 24px var(--rail-gap);
		align-items: start;
	}

	.year-heading {
		position: sticky;
		top: 96px;
	}

	.year-heading h2 {
		font-size: clamp(2rem, 1.4rem + 2vw, 3rem);
		font-weight: 700;
		line-height: 1;
		letter-spacing: -0.02em;
	}

	.year-heading span {
		display: block;
		margin-top: 8px;
		color: var(--ink-3);
		font-size: var(--small);
		font-weight: 600;
	}

	.publication-list {
		margin: 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid var(--ink);
	}

	.publication {
		padding: 24px 0 26px;
		border-bottom: 1px solid var(--rule);
	}

	.publication.highlighted {
		padding-inline: 18px;
		background: var(--signal-tint);
	}

	.flag {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		margin-left: 14px;
		color: var(--signal-ink);
		font-style: normal;
		font-weight: 700;
		white-space: nowrap;
	}

	.mark {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--signal);
	}

	.publication h3 {
		max-width: 72ch;
		font-size: var(--step-1);
		line-height: 1.35;
	}

	.authors {
		max-width: 90ch;
		margin-top: 10px;
		color: var(--ink-2);
		font-size: var(--small);
		line-height: 1.6;
	}

	.venue {
		margin-top: 4px;
		color: var(--ink-3);
		font-size: var(--small);
	}

	.pub-type {
		color: var(--ink-2);
		font-weight: 700;
	}

	.venue cite {
		font-style: italic;
	}

	.ivan {
		color: var(--ink);
		font-weight: 700;
	}

	.publication-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 4px 22px;
		margin-top: 12px;
	}

	.publication-actions a {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 6px 0;
		color: var(--signal-ink);
		font-size: var(--small);
		font-weight: 700;
	}

	.publication-actions a:hover {
		color: var(--ink);
	}

	.publication-actions :global(svg) {
		width: 15px;
		height: 15px;
	}

	@media (max-width: 900px) {
		.caption,
		.year-group {
			grid-template-columns: 1fr;
		}

		.year-heading {
			position: static;
		}
	}
</style>
