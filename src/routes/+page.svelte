<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve, asset } from '$app/paths';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import ContactForm from '#lib/components/ContactForm.svelte';
	import { reveal } from '#lib/actions/reveal.ts';
	import { initMotion, initResearchStage } from '#lib/motion/motion.ts';
	import { beamLight, turntable } from '#lib/motion/specimen.ts';
	import {
		alumni,
		group,
		logos,
		news,
		people,
		profiles,
		researchAreas,
		software,
		visitors
	} from '#lib/content/site.ts';
	import { formatAuthors, formatVenue } from '#lib/content/publicationTypes.ts';

	let { data } = $props();

	let main: HTMLElement;
	let studies: HTMLElement;

	// The title is set word by word so each word can rise out of its own mask on arrival.
	const titleWords = group.name.split(' ');
	const panelLetters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

	// Photos and logos are dropped in later; hide the image if the file is not there yet
	// so the initials / letter fallback shows instead of a broken image.
	function hideMissing(event: Event) {
		const image = event.currentTarget as HTMLImageElement;
		image.style.display = 'none';
	}

	onMount(() => {
		const stopStage = initResearchStage(studies);
		const stopMotion = initMotion(main);
		return () => {
			stopMotion();
			stopStage();
		};
	});

	function initials(name: string) {
		return name
			.replace(/^(Prof\.|Dr\.)\s+/i, '')
			.split(/\s+/)
			.map((part) => part[0])
			.filter(Boolean)
			.slice(0, 2)
			.join('')
			.toUpperCase();
	}
</script>

{#snippet arrow()}
	<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M5 3h8v8M13 3 3.5 12.5" />
	</svg>
{/snippet}

<SiteHeader />

<main id="main-content" bind:this={main}>
	<!-- The specimen: the group's name beside a real quantum dot in an imaging field. -->
	<section class="hero on-field" aria-labelledby="hero-title" use:beamLight>
		<div class="hero-strip">
			<span>Computational molecular science</span>
			<!-- Core size is the volume-equivalent diameter of the 993 Cd and Se atoms in the render. No Ø sign: the mono face slashes its zero, so it would read as "0". -->
			<span class="data">CdSe core 3.7&nbsp;nm · 88&nbsp;oleate · 24&nbsp;oleylammonium</span>
		</div>
		<div class="hero-grid">
			<div class="hero-copy">
				<h1 id="hero-title">
					{#each titleWords as word, index}<span class="word"><span style={`--i: ${index}`}>{word}</span></span>{' '}{/each}
				</h1>
				<p class="lede">{group.tagline}</p>
				<div class="hero-actions">
					<a class="button solid" href="#research">Explore research</a>
					<a class="button outline" href="#contact">Get in touch</a>
				</div>
			</div>
			{#if group.heroImage}
				<figure class="specimen" use:turntable>
					<div class="specimen-media">
						<div class="beam" aria-hidden="true"></div>
						<img
						src={asset(group.heroImage)}
						srcset="{asset(group.heroImageSmall)} 560w, {asset(group.heroImage)} 1000w, {asset(group.heroImageLarge)} 1400w"
						sizes="(max-width: 460px) 82vw, (max-width: 980px) 400px, (max-width: 1800px) 40vw, 720px"
						alt={group.heroImageAlt}
						width="1000"
						height="1000"
						loading="eager"
						fetchpriority="high"
						decoding="async"
					/>
						<!-- The same dot, ray-traced in Kristyx through one full turn. Fetched after the page has loaded;
						     its first frame is the still above, so the swap is invisible. -->
						<video class="turntable" muted loop playsinline preload="none" disablepictureinpicture disableremoteplayback aria-hidden="true" tabindex="-1">
							<source data-src={asset(group.heroTurntable.large)} type="video/mp4" media="(min-width: 700px)" />
							<source data-src={asset(group.heroTurntable.small)} type="video/mp4" />
						</video>
					</div>
					<p class="turn-hint data" id="turn-hint" aria-hidden="true">
						<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.5 8A5.5 5.5 0 1 1 11.9 4.1M13.5 2.5v3h-3" /></svg>
						Drag to turn<span class="sr-only"> it, or use the left and right arrow keys</span>
					</p>
					<figcaption>
						<a href={group.heroCredit.href} target="_blank" rel="noopener noreferrer">
							{group.heroCredit.label}
						</a>
					</figcaption>
				</figure>
			{/if}
		</div>
	</section>

	<!-- The plate's caption: who, where, and the group's record in figures. -->
	<section class="caption" aria-label="About the group">
		<div class="caption-pi">
			<div class="caption-logos" aria-label="Affiliations">
				{#each logos as logo}
					{#if logo.href}
						<a href={logo.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${logo.name} website`}>
							<img src={asset(logo.src)} alt={logo.alt} />
						</a>
					{:else}
						<img src={asset(logo.src)} alt={logo.alt} />
					{/if}
				{/each}
			</div>
			<p class="pi-name">{group.pi}</p>
			<p>{group.title}</p>
			<p>{group.affiliation}</p>
		</div>
		<p class="caption-description">{group.description}</p>
		<dl class="readouts" aria-label="Research positioning">
			<div>
				<dt>Research directions</dt>
				<dd class="data" data-count={researchAreas.length}>{researchAreas.length}</dd>
			</div>
			<div>
				<dt>Active software and platform projects</dt>
				<dd class="data" data-count={software.length}>{software.length}</dd>
			</div>
			<div>
				<dt>People in the group</dt>
				<dd class="data" data-count={people.length}>{people.length}</dd>
			</div>
			<div>
				<dt>Publications</dt>
				<dd class="data" data-count={data.publicationCount}>{data.publicationCount}</dd>
			</div>
		</dl>
	</section>

	<section class="plate-section" id="research" aria-labelledby="research-title">
		<header class="plate-head">
			<p class="plate-label">Research</p>
			<h2 data-split id="research-title">Research directions</h2>
			<p data-rise>
				We combine atomistic modelling, electronic structure theory, machine learning, and
				open software to understand and design colloidal quantum dots.
			</p>
		</header>
		<div class="plate-body studies" bind:this={studies}>
			<!-- Wide screens: the figure stays pinned beside the text and each plate is acquired in turn.
			     A visual duplicate of the inline figures below, so it is hidden from assistive technology. -->
			<div class="stage" aria-hidden="true" style={`grid-row: 1 / span ${researchAreas.length}`}>
				<div class="stage-frame">
					{#each researchAreas as area, index}
						{#if area.image}
							<figure class="plate stage-plate" class:specimen-fit={area.imageFit === 'specimen'} data-index={index}>
								<figcaption class="plate-strip">
									<span class="plate-id"><span class="plate-letter">{panelLetters[index]}</span>{area.kicker}</span>
									{#if area.status}
										<span class="status data"><span class="status-dot"></span>{area.status}</span>
									{/if}
								</figcaption>
								<div class="plate-field">
									<img src={asset(area.image)} alt="" fetchpriority="low" onerror={hideMissing} />
								</div>
							</figure>
						{/if}
					{/each}
				</div>
				<div class="stage-index">
					{#each researchAreas as area, index}
						<span class="stage-tick"><span class="data">{panelLetters[index]}</span>{area.kicker}</span>
					{/each}
				</div>
			</div>
			{#each researchAreas as area, index}
				<article class="study" data-study={index}>
					{#if area.image}
						<figure class="plate" class:specimen-fit={area.imageFit === 'specimen'}>
							<figcaption class="plate-strip">
								<span class="plate-id"><span class="plate-letter" aria-hidden="true">{panelLetters[index]}</span>{area.kicker}</span>
								{#if area.status}
									<span class="status data"><span class="status-dot" aria-hidden="true"></span>{area.status}</span>
								{/if}
							</figcaption>
							<div class="plate-field" use:reveal>
								<!-- The research figures are small (about 140 KB together) and are the page's main content: fetch them after the hero, without waiting for a scroll. -->
								<img src={asset(area.image)} alt="" fetchpriority="low" onerror={hideMissing} data-scrub />
							</div>
						</figure>
					{/if}
					<div class="study-text" data-rise>
						<h3>{area.title}</h3>
						{#if !area.image}
							<!-- Without a figure there is no plate strip, so area and status follow the title. -->
							<p class="study-kicker">{area.kicker}{#if area.status}{' · '}{area.status}{/if}</p>
						{/if}
						{#if area.question}
							<p class="question">{area.question}</p>
						{/if}
						<p class="study-desc">{area.description}</p>
						<ul class="terms" aria-label="Methods">
							{#each area.methods as method}
								<li>{method}</li>
							{/each}
						</ul>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<section class="plate-section" id="software" aria-labelledby="software-title">
		<header class="plate-head">
			<p class="plate-label">Reusable science</p>
			<h2 data-split id="software-title">Software and resources</h2>
			<p data-rise>
				Open platforms and computational tools developed by the group for model construction,
				force-field training, excited-state analysis, visualisation, and large-scale simulations.
			</p>
		</header>
		<ul class="plate-body tools" data-stagger>
			{#each software as item}
				<li>
					<a class="tool" href={item.link} target="_blank" rel="noreferrer">
						<span class="tool-logo">
							<span aria-hidden="true">{item.name.slice(0, 1)}</span>
							{#if item.logo}
								<img src={asset(item.logo)} alt={`${item.name} logo`} loading="lazy" onerror={hideMissing} />
							{/if}
						</span>
						<span class="tool-name">
							<h3>{item.name}</h3>
							<span>{item.linkLabel}</span>
						</span>
						<span class="tool-desc">
							<span>{item.description}</span>
							<span class="tool-tags">
								{#each item.tags as tag}
									<span>{tag}</span>
								{/each}
							</span>
						</span>
						<span class="tool-arrow">{@render arrow()}</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>

	<section class="plate-section" id="people" aria-labelledby="people-title">
		<header class="plate-head">
			<p class="plate-label">Team</p>
			<h2 data-split id="people-title">People</h2>
			<p data-rise>
				Current group members working on machine-learning force fields, atomistic quantum dot
				simulations, electronic structure, and digital platforms.
			</p>
		</header>
		<div class="plate-body people" data-stagger>
			{#each people as member}
				<article class="person">
					<div class="portrait">
						<span aria-hidden="true">{initials(member.name)}</span>
						{#if member.photo}
							<img src={asset(member.photo)} alt={member.name} loading="lazy" onerror={hideMissing} />
						{/if}
					</div>
					<p class="role">{member.role}</p>
					<h3>
						{#if member.website}
							<a href={member.website} target="_blank" rel="noreferrer">{member.name}</a>
						{:else}
							{member.name}
						{/if}
					</h3>
					<p class="focus">{member.focus}</p>
					{#if member.website}
						<a
							class="site-link"
							href={member.website}
							target="_blank"
							rel="noreferrer"
							aria-label={`Visit ${member.name}'s website`}
						>
							Website {@render arrow()}
						</a>
					{/if}
				</article>
			{/each}
		</div>

		<div class="sub-block">
			<header class="plate-head compact">
				<p class="plate-label">Former members</p>
				<h2 data-split>Alumni</h2>
			</header>
			<div class="plate-body roster" data-stagger>
				{#each alumni as member}
					<article class="entry">
						<div class="portrait small">
							<span aria-hidden="true">{initials(member.name)}</span>
							{#if member.photo}
								<img src={asset(member.photo)} alt={member.name} loading="lazy" onerror={hideMissing} />
							{/if}
						</div>
						<div>
							<p class="role">{member.role}</p>
							<h3>
								{#if member.website}
									<a href={member.website} target="_blank" rel="noreferrer">{member.name}</a>
								{:else}
									{member.name}
								{/if}
							</h3>
							<p class="focus">{member.focus}</p>
							{#if member.website}
								<a
									class="site-link"
									href={member.website}
									target="_blank"
									rel="noreferrer"
									aria-label={`Visit ${member.name}'s website`}
								>
									Website {@render arrow()}
								</a>
							{/if}
							{#if member.currentPosition}
								<p class="now"><strong>Current position:</strong> {member.currentPosition}</p>
							{/if}
						</div>
					</article>
				{/each}
			</div>
		</div>

		<div class="sub-block">
			<header class="plate-head compact">
				<p class="plate-label">Guests and collaborators</p>
				<h2 data-split>Visitors</h2>
			</header>
			<div class="plate-body roster" data-stagger>
				{#each visitors as visitor}
					<article class="entry no-portrait">
						<div>
							<p class="role">{visitor.role}</p>
							<h3>{visitor.name}</h3>
							<p class="focus">{visitor.focus}</p>
							{#if visitor.period}
								<p class="period data">{visitor.period}</p>
							{/if}
						</div>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<section class="plate-section" id="publications" aria-labelledby="publications-title">
		<header class="plate-head">
			<p class="plate-label">Selected outputs</p>
			<h2 data-split id="publications-title">Highlighted publications</h2>
			<p data-rise>
				A curated selection from Ivan Infante's Scopus publication record.
				The complete record is available on the publications page.
			</p>
		</header>
		<div class="plate-body">
			<ol class="references" data-stagger>
				{#each data.highlightedPublications as publication}
					<li class="reference">
						<span class="year data">{publication.year}</span>
						<div>
							<h3>{publication.title}</h3>
							<p class="authors">{formatAuthors(publication.authors)}</p>
							<p class="venue">{formatVenue(publication)}</p>
							{#if publication.doiUrl}
								<a class="site-link" href={publication.doiUrl} target="_blank" rel="noreferrer">DOI {@render arrow()}</a>
							{/if}
						</div>
					</li>
				{/each}
			</ol>
			<a class="button outline all-link" data-rise href={resolve('publications/')}>
				View all {data.publicationCount} publications
				<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" /></svg>
			</a>
		</div>
	</section>

	<section class="plate-section" id="news" aria-labelledby="news-title">
		<header class="plate-head">
			<p class="plate-label">Updates</p>
			<h2 data-split id="news-title">News</h2>
		</header>
		<div class="plate-body timeline" data-stagger>
			{#each news as item}
				<article>
					<span class="data">{item.date}</span>
					<div>
						<h3>{item.title}</h3>
						<p>{item.description}</p>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<section class="plate-section contact" id="contact" aria-labelledby="contact-title">
		<header class="plate-head">
			<p class="plate-label">Contact</p>
			<h2 data-split id="contact-title">Work with us</h2>
			<p data-rise>{group.heroNote}</p>
		</header>
		<div class="plate-body contact-grid" data-stagger>
			<div>
				<dl class="contact-details">
					<div>
						<dt>Principal Investigator</dt>
						<dd>{group.pi}</dd>
					</div>
					<div>
						<dt>Location</dt>
						<dd>{group.location}</dd>
					</div>
					<div>
						<dt>Address</dt>
						<dd>{group.address}</dd>
					</div>
					<div>
						<dt>Email</dt>
						<dd><a href={`mailto:${group.email}`}>{group.email}</a></dd>
					</div>
				</dl>
				<div class="profiles" aria-label="Profile links">
					{#each profiles as profile}
						<a href={profile.href} target="_blank" rel="noreferrer">{profile.label} {@render arrow()}</a>
					{/each}
				</div>
			</div>
			<ContactForm />
		</div>
	</section>
</main>

<SiteFooter />

<style>
	/* ---------- Hero: the imaging field ---------- */
	.hero {
		position: relative;
		display: flex;
		flex-direction: column;
		min-height: clamp(560px, calc(100svh - 250px), 760px);
		padding: 0 var(--gutter) clamp(24px, 3vw, 40px);
		overflow: hidden;
		background-color: var(--field);
		background-image: var(--fringes);
	}

	/* The beam under the pointer: the lattice fringes brighten in a soft spot (fine pointers only). */
	.hero::before {
		content: '';
		position: absolute;
		inset: 0;
		background:
			radial-gradient(circle 360px at var(--mx, 72%) var(--my, 52%), rgba(214, 220, 226, 0.14), transparent 72%),
			repeating-linear-gradient(118deg, rgba(255, 255, 255, 0.2) 0 1px, transparent 1px 7px);
		-webkit-mask-image: radial-gradient(circle 340px at var(--mx, 72%) var(--my, 52%), #000 10%, transparent 75%);
		mask-image: radial-gradient(circle 340px at var(--mx, 72%) var(--my, 52%), #000 10%, transparent 75%);
		opacity: 0;
		transition: opacity 900ms var(--ease-out);
		pointer-events: none;
	}

	.hero:global(.is-lit)::before {
		opacity: 1;
	}

	.hero-strip {
		position: relative;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 6px 24px;
		padding: 18px 0 14px;
		color: var(--on-field-3);
		font-size: var(--small);
		font-weight: 600;
	}

	.hero-strip::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 1px;
		background: var(--field-rule);
		transform-origin: left;
	}

	/* The hero's arrival (this rule drawing in, the beam converging, the specimen focusing) plays on a
	   first load with motion allowed; arriving by navigation, the page glide carries it. */
	:global(html.motion:not(.navigated)) .hero-strip::after {
		animation: draw-rule 1100ms var(--ease-out) 150ms both;
	}

	.hero-strip .data {
		color: var(--on-field-2);
	}

	.hero-grid {
		position: relative;
		flex: 1;
		display: grid;
		grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
		gap: clamp(28px, 4vw, 72px);
		align-items: center;
		padding-top: clamp(24px, 3vw, 40px);
	}

	.hero-copy {
		position: relative;
		z-index: 1;
		max-width: 760px;
	}

	h1 {
		color: var(--on-field);
		font-size: var(--step-4);
		line-height: 1.02;
		letter-spacing: -0.025em;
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
		animation: word-rise 750ms var(--ease-out) both;
		animation-delay: calc(var(--i) * 40ms);
	}

	:global(.motion:not(.navigated)) .hero-strip > span,
	:global(.motion:not(.navigated)) .lede,
	:global(.motion:not(.navigated)) .hero-actions {
		animation: rise 700ms var(--ease-out) both;
	}

	:global(.motion:not(.navigated)) .hero-strip > span {
		animation-delay: 120ms;
	}

	:global(.motion:not(.navigated)) .lede {
		animation-delay: 200ms;
	}

	:global(.motion:not(.navigated)) .hero-actions {
		animation-delay: 280ms;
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

	.lede {
		max-width: 60ch;
		margin-top: clamp(20px, 2.4vw, 30px);
		color: var(--on-field-2);
		font-size: var(--step-1);
		line-height: 1.55;
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
		margin-top: clamp(28px, 3vw, 40px);
	}

	.specimen {
		position: relative;
		display: grid;
		place-items: center;
		min-width: 0;
		border-radius: 50%;
		touch-action: pan-y;
	}

	.specimen-media {
		position: relative;
		width: min(100%, 740px, max(320px, calc(100svh - 260px)));
		aspect-ratio: 1;
	}

	.specimen:global(.can-turn) {
		cursor: grab;
	}

	.specimen:global(.is-dragging) {
		cursor: grabbing;
	}

	/* The illuminated spot of the beam: it converges as the specimen comes into focus. */
	.beam {
		position: absolute;
		inset: -6%;
		border-radius: 50%;
		background: radial-gradient(closest-side, #2b3137 0%, #20252a 46%, rgba(18, 20, 23, 0) 100%);
	}

	:global(html.motion:not(.navigated)) .beam {
		animation: converge 1500ms var(--ease-out) both;
	}

	.specimen img,
	.turntable {
		position: absolute;
		inset: 0;
		display: block;
		width: 100%;
		height: 100%;
		object-fit: contain;
		user-select: none;
		-webkit-user-drag: none;
	}

	:global(html.motion:not(.navigated)) .specimen img {
		animation: focus 1500ms var(--ease-out) both;
	}

	/* The movie is rendered on black: lighten lets the field, the beam spot and the pointer light show
	   through wherever the dot is not, as they do through the still's transparency. */
	.turntable {
		opacity: 0;
		mix-blend-mode: lighten;
		-webkit-mask-image: radial-gradient(closest-side, #000 90%, transparent 100%);
		mask-image: radial-gradient(closest-side, #000 90%, transparent 100%);
		transition: opacity 700ms var(--ease-out);
		pointer-events: none;
	}

	.specimen:global(.is-live) .turntable {
		opacity: 1;
	}

	.specimen:global(.is-live) img {
		opacity: 0;
		transition: opacity 0ms 700ms;
	}

	.turn-hint {
		position: absolute;
		left: 0;
		bottom: 0;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		color: var(--on-field-3);
		opacity: 0;
		transform: translateY(6px);
		transition:
			opacity 600ms var(--ease-out) 400ms,
			transform 600ms var(--ease-out) 400ms;
		pointer-events: none;
	}

	.turn-hint svg {
		width: 15px;
		height: 15px;
	}

	.specimen:global(.can-turn) .turn-hint {
		opacity: 1;
		transform: none;
	}

	.specimen:global(.is-dragging) .turn-hint {
		color: var(--signal);
	}

	.specimen figcaption {
		position: absolute;
		right: 0;
		bottom: 0;
		font-size: var(--small);
	}

	.specimen figcaption a {
		color: var(--on-field-3);
		text-decoration-color: transparent;
		transition:
			color 180ms var(--ease-out),
			text-decoration-color 180ms var(--ease-out);
	}

	.specimen figcaption a:hover {
		color: var(--on-field);
		text-decoration-color: var(--signal);
	}

	@keyframes focus {
		from {
			filter: blur(14px) brightness(1.35);
			transform: scale(1.04);
		}
		to {
			filter: none;
			transform: none;
		}
	}

	@keyframes converge {
		from {
			opacity: 0.4;
			transform: scale(1.5);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	@keyframes draw-rule {
		from {
			transform: scaleX(0);
		}
		to {
			transform: none;
		}
	}

	/* ---------- Caption band under the field ---------- */
	:global(.motion:not(.navigated)) .caption > * {
		animation: rise 700ms var(--ease-out) both;
	}

	:global(.motion:not(.navigated)) .caption > :nth-child(1) {
		animation-delay: 360ms;
	}

	:global(.motion:not(.navigated)) .caption > :nth-child(2) {
		animation-delay: 410ms;
	}

	:global(.motion:not(.navigated)) .caption > :nth-child(3) {
		animation-delay: 460ms;
	}

	/* The counters start at zero once the script runs; if it never does, the real numbers appear. */
	:global(.motion:not(.motion-ready)) [data-count] {
		opacity: 0;
		animation: failsafe-show 1ms 2.5s forwards;
	}

	@keyframes failsafe-show {
		to {
			opacity: 1;
		}
	}

	.caption {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr) minmax(0, 1fr);
		gap: clamp(28px, 4vw, 64px);
		padding: clamp(32px, 4vw, 52px) var(--gutter);
		border-bottom: 1px solid var(--rule);
		background: var(--white);
	}

	.caption-pi p {
		color: var(--ink-2);
		font-size: var(--small);
		line-height: 1.5;
	}

	.caption-pi .pi-name {
		color: var(--ink);
		font-size: var(--step-1);
		font-weight: 700;
	}

	.caption-logos {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 24px;
		margin-bottom: 20px;
	}

	.caption-logos img {
		display: block;
		width: auto;
		max-width: 168px;
		max-height: 44px;
		object-fit: contain;
	}

	.caption-description {
		max-width: var(--measure);
		color: var(--ink-2);
	}

	.readouts {
		display: grid;
		align-content: start;
	}

	.readouts div {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 20px;
		padding: 9px 0;
		border-bottom: 1px solid var(--rule);
	}

	.readouts div:first-child {
		border-top: 1px solid var(--ink);
	}

	.readouts dt {
		color: var(--ink-2);
		font-size: var(--small);
	}

	.readouts dd {
		color: var(--ink);
		font-size: 1.125rem;
		font-weight: 700;
	}

	/* ---------- Research: figure plates ---------- */
	.studies {
		display: grid;
	}

	.study {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
		gap: clamp(24px, 4vw, 64px);
		align-items: start;
		padding: clamp(32px, 4vw, 52px) 0;
		border-top: 1px solid var(--rule);
		border-left: 0 solid var(--rule);
	}

	.study:first-of-type {
		padding-top: 0;
		border-top: 0;
	}

	.plate {
		margin: 0;
		background-color: var(--field);
		background-image: var(--fringes);
	}

	/* ---------- Research on wide screens: a pinned stage, one plate acquired per direction ---------- */
	.stage {
		display: none;
	}

	.studies:global(.has-stage) {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
		column-gap: clamp(32px, 4.5vw, 72px);
		align-items: start;
	}

	.studies:global(.has-stage) .stage {
		position: sticky;
		top: max(96px, calc(50svh - 230px));
		display: block;
		grid-column: 1;
	}

	.stage-frame {
		position: relative;
		display: grid;
		overflow: hidden;
		background-color: var(--field);
	}

	.stage-plate {
		grid-area: 1 / 1;
		clip-path: inset(0 0 100% 0);
	}

	.stage-plate:global([data-state='prev']) {
		z-index: 1;
		clip-path: inset(0);
	}

	/* The new plate is acquired top to bottom, behind the scan line (with reduced motion it simply appears). */
	.stage-plate:global([data-state='active']) {
		z-index: 2;
		clip-path: inset(0);
	}

	@media (prefers-reduced-motion: no-preference) {
		.stage-plate:global([data-state='active']) {
			transition: clip-path 1000ms var(--ease-out);
		}
	}

	.stage-frame::after {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 3;
		background: linear-gradient(
			180deg,
			rgba(250, 98, 74, 0) 0,
			rgba(250, 98, 74, 0) calc(100% - 72px),
			rgba(250, 98, 74, 0.14) calc(100% - 2px),
			rgba(250, 98, 74, 0.9) calc(100% - 2px)
		);
		opacity: 0;
		transform: translateY(-100%);
		pointer-events: none;
	}

	@media (prefers-reduced-motion: no-preference) {
		.stage:global(.scanning) .stage-frame::after {
			animation: scan 1000ms var(--ease-out) both;
		}
	}

	.stage-index {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 10px;
		margin-top: 16px;
	}

	@media (min-width: 1240px) {
		.stage-index {
			grid-template-columns: none;
			grid-auto-columns: minmax(0, 1fr);
			grid-auto-flow: column;
		}
	}

	.stage-tick {
		display: flex;
		gap: 8px;
		align-items: baseline;
		padding-top: 10px;
		border-top: 2px solid var(--rule);
		color: var(--ink-3);
		font-size: var(--small);
		font-weight: 600;
		line-height: 1.3;
		transition:
			color 400ms var(--ease-out),
			border-color 400ms var(--ease-out);
	}

	.stage-tick .data {
		color: inherit;
		font-weight: 700;
	}

	.stage-tick:global(.is-active) {
		border-top-color: var(--signal);
		color: var(--ink);
	}

	.studies:global(.has-stage) .study {
		grid-column: 2;
		grid-template-columns: minmax(0, 1fr);
		align-content: center;
		min-height: 64svh;
		padding: 48px 0 48px clamp(24px, 3vw, 40px);
		border-top-width: 0;
		border-left-width: 2px;
		transition: border-left-color 500ms var(--ease-out);
	}

	.studies:global(.has-stage) .study:global(.is-active) {
		border-left-color: var(--signal);
	}

	.studies:global(.has-stage) .study > .plate {
		display: none;
	}

	/* The plate's data strip, read like the hero's: identity on the left, state on the right. */
	.plate-strip {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 6px 16px;
		padding: 11px 14px 10px;
		border-bottom: 1px solid var(--field-rule);
		color: var(--on-field-2);
		font-size: var(--small);
		font-weight: 600;
		line-height: 1.3;
	}

	.plate-id {
		display: inline-flex;
		align-items: baseline;
		gap: 12px;
		min-width: 0;
	}

	.plate-field {
		position: relative;
		aspect-ratio: 16 / 10;
		overflow: hidden;
	}

	.plate img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: filter 320ms var(--ease-out);
	}

	.plate.specimen-fit img {
		padding: 6% 10%;
		object-fit: contain;
	}

	.plate-letter {
		color: var(--on-field);
		font-size: 1.25rem;
		font-weight: 800;
		line-height: 1;
		transition: color 220ms var(--ease-out);
	}

	/* Acquisition: the first time a plate scrolls into view, one scan line sweeps the field.
	   The figure itself is always fully visible; the sweep only passes over it. */
	.plate-field::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(
			180deg,
			rgba(255, 255, 255, 0) 0,
			rgba(255, 255, 255, 0) calc(100% - 64px),
			rgba(255, 255, 255, 0.1) calc(100% - 2px),
			rgba(255, 255, 255, 0.85) calc(100% - 2px)
		);
		transform: translateY(-100%);
		pointer-events: none;
	}

	.plate-field:global(.is-visible)::after {
		animation: scan 1400ms var(--ease-out) 150ms both;
	}

	@keyframes scan {
		0% {
			opacity: 1;
			transform: translateY(-100%);
		}
		82% {
			opacity: 1;
		}
		100% {
			opacity: 0;
			transform: translateY(0);
		}
	}

	.study:hover .plate img {
		filter: brightness(1.1);
	}

	.study:hover .plate-letter {
		color: var(--signal);
	}

	.study-kicker {
		margin-top: 8px;
		color: var(--ink-3);
		font-size: var(--small);
		font-weight: 700;
	}

	.status {
		display: inline-flex;
		flex: none;
		align-items: center;
		gap: 8px;
		color: var(--on-field-2);
		font-weight: 400;
	}

	.status-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--signal);
	}

	.study h3 {
		font-size: var(--step-2);
		line-height: 1.2;
		letter-spacing: -0.01em;
	}

	.question {
		margin-top: 12px;
		color: var(--ink);
		font-size: var(--step-1);
		font-style: italic;
		line-height: 1.45;
	}

	.study-desc {
		max-width: var(--measure);
		margin-top: 14px;
		color: var(--ink-2);
	}

	.terms {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin: 20px 0 0;
		padding: 0;
		list-style: none;
	}

	.terms li {
		padding: 5px 10px;
		border: 1px solid var(--rule);
		border-radius: 2px;
		background: var(--white);
		color: var(--ink-2);
		font-size: var(--small);
		line-height: 1.4;
	}

	/* ---------- Software: an index of tools ---------- */
	.tools {
		margin-top: 0;
		margin-bottom: 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid var(--ink);
	}

	.tool {
		display: grid;
		grid-template-columns: 60px minmax(160px, 230px) minmax(0, 1fr) 24px;
		gap: 24px;
		align-items: start;
		padding: 22px 12px;
		border-bottom: 1px solid var(--rule);
		text-decoration: none;
		transition: background-color 200ms var(--ease-out);
	}

	.tool:hover {
		background: var(--white);
	}

	.tool-logo {
		position: relative;
		display: grid;
		width: 60px;
		height: 60px;
		place-items: center;
		overflow: hidden;
		border: 1px solid var(--rule);
		border-radius: 2px;
		background: var(--white);
		color: var(--ink-3);
		font-size: 1.4rem;
		font-weight: 700;
	}

	.tool-logo img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		padding: 7px;
		object-fit: contain;
		background: var(--white);
	}

	.tool-name {
		display: grid;
		gap: 4px;
	}

	.tool-name h3 {
		font-size: var(--step-1);
		line-height: 1.25;
	}

	.tool-name > span {
		color: var(--ink-3);
		font-size: var(--small);
	}

	.tool-desc {
		display: grid;
		gap: 12px;
		color: var(--ink-2);
	}

	.tool-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 8px;
	}

	.tool-tags span {
		padding: 3px 9px;
		border: 1px solid var(--rule);
		border-radius: 2px;
		color: var(--ink-3);
		font-size: 0.875rem;
	}

	.tool-arrow {
		color: var(--ink-3);
		transition:
			color 200ms var(--ease-out),
			transform 200ms var(--ease-out);
	}

	.tool-arrow :global(svg),
	.site-link :global(svg),
	.profiles :global(svg) {
		display: block;
		width: 16px;
		height: 16px;
	}

	.tool-arrow :global(svg) {
		width: 20px;
		height: 20px;
		margin-top: 4px;
	}

	.tool:hover .tool-arrow {
		color: var(--signal-ink);
		transform: translate(2px, -2px);
	}

	.tool:hover h3 {
		text-decoration: underline;
		text-decoration-color: var(--signal);
		text-decoration-thickness: 1.5px;
		text-underline-offset: 0.22em;
	}

	/* ---------- People: a contact sheet ---------- */
	.people {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: 40px 28px;
	}

	.portrait {
		position: relative;
		display: grid;
		aspect-ratio: 1;
		place-items: center;
		overflow: hidden;
		margin-bottom: 16px;
		background-color: var(--field);
		background-image: var(--fringes);
		color: var(--on-field-2);
		font-size: 1.75rem;
		font-weight: 700;
	}

	.portrait img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: filter 320ms var(--ease-out);
	}

	.person:hover .portrait img {
		filter: brightness(1.06) contrast(1.04);
	}

	.portrait.small {
		width: 64px;
		height: 64px;
		margin-bottom: 0;
		flex: none;
		font-size: 1.05rem;
	}

	.role {
		color: var(--ink-3);
		font-size: var(--small);
		font-weight: 700;
	}

	.person h3,
	.entry h3 {
		margin-top: 2px;
		font-size: var(--step-1);
		line-height: 1.3;
	}

	.person h3 a,
	.entry h3 a {
		text-decoration-color: transparent;
		transition: text-decoration-color 180ms var(--ease-out);
	}

	.person h3 a:hover,
	.entry h3 a:hover {
		text-decoration-color: var(--signal);
	}

	.focus {
		margin-top: 6px;
		color: var(--ink-2);
		font-size: var(--small);
		line-height: 1.55;
	}

	.site-link {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		margin-top: 10px;
		padding: 4px 0;
		color: var(--signal-ink);
		font-size: var(--small);
		font-weight: 700;
	}

	.site-link:hover {
		color: var(--ink);
	}

	.sub-block {
		margin-top: clamp(64px, 7vw, 104px);
	}

	.plate-head.compact {
		margin-bottom: 28px;
	}

	.plate-head.compact h2 {
		font-size: var(--step-2);
	}

	.roster {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0 32px;
	}

	.entry {
		display: flex;
		align-items: flex-start;
		gap: 16px;
		padding: 20px 0 24px;
		border-top: 1px solid var(--rule);
	}

	.now {
		margin-top: 10px;
		color: var(--ink-2);
		font-size: var(--small);
		line-height: 1.5;
	}

	.now strong {
		color: var(--ink);
	}

	.period {
		margin-top: 8px;
		color: var(--ink);
	}

	/* ---------- Publications: references ---------- */
	.references {
		margin: 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid var(--ink);
	}

	.reference {
		display: grid;
		grid-template-columns: 80px minmax(0, 1fr);
		gap: 24px;
		padding: 24px 0;
		border-bottom: 1px solid var(--rule);
	}

	.year {
		padding-top: 3px;
		color: var(--ink);
		font-size: 1rem;
		font-weight: 700;
	}

	.reference h3 {
		max-width: 70ch;
		font-size: var(--step-1);
		line-height: 1.35;
	}

	.authors {
		margin-top: 8px;
		color: var(--ink-2);
		font-size: var(--small);
		line-height: 1.55;
	}

	.venue {
		margin-top: 4px;
		color: var(--ink-3);
		font-size: var(--small);
		font-style: italic;
	}

	.all-link {
		margin-top: 32px;
	}

	/* ---------- News ---------- */
	.timeline {
		border-top: 1px solid var(--ink);
	}

	.timeline article {
		display: grid;
		grid-template-columns: 110px minmax(0, 1fr);
		gap: 24px;
		padding: 22px 0;
		border-bottom: 1px solid var(--rule);
	}

	.timeline .data {
		padding-top: 3px;
		color: var(--ink);
		font-weight: 700;
	}

	.timeline h3 {
		font-size: var(--step-1);
		line-height: 1.3;
	}

	.timeline p {
		max-width: var(--measure);
		margin-top: 6px;
		color: var(--ink-2);
	}

	/* ---------- Contact ---------- */
	.contact {
		background: var(--white);
	}

	.contact-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
		gap: clamp(32px, 5vw, 80px);
		align-items: start;
	}

	.contact-details {
		display: grid;
		border-top: 1px solid var(--ink);
	}

	.contact-details div {
		padding: 14px 0;
		border-bottom: 1px solid var(--rule);
	}

	.contact-details dt {
		color: var(--ink-3);
		font-size: var(--small);
		font-weight: 700;
	}

	.contact-details dd {
		margin-top: 2px;
		color: var(--ink);
		font-weight: 600;
		line-height: 1.5;
	}

	.profiles {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 24px;
	}

	.profiles a {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
		padding: 0 14px;
		border: 1px solid var(--rule-2);
		border-radius: 2px;
		font-size: var(--small);
		font-weight: 700;
		text-decoration: none;
		transition:
			border-color 180ms var(--ease-out),
			background-color 180ms var(--ease-out);
	}

	.profiles a:hover {
		border-color: var(--ink);
		background: var(--paper);
	}

	/* ---------- Responsive ---------- */
	@media (max-width: 1100px) {
		.caption {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		}

		.caption-description {
			grid-column: 2;
			grid-row: 1;
		}

		.readouts {
			grid-column: 1 / -1;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			column-gap: 32px;
		}

		.readouts div:nth-child(2) {
			border-top: 1px solid var(--ink);
		}

		.tool {
			grid-template-columns: 60px minmax(0, 1fr) 24px;
		}

		.tool-desc {
			grid-column: 2;
		}

		.tool-arrow {
			grid-column: 3;
			grid-row: 1;
		}

		.roster {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 980px) {
		.hero {
			min-height: 0;
		}

		.hero-grid {
			grid-template-columns: 1fr;
		}

		.specimen {
			order: -1;
			width: 100%;
			grid-template-columns: auto 1fr;
			align-items: center;
			row-gap: 10px;
		}

		.specimen-media {
			grid-column: 1 / -1;
			justify-self: center;
			width: min(100%, 400px);
		}

		.turn-hint {
			position: static;
			grid-column: 1;
			grid-row: 2;
		}


		.specimen figcaption {
			position: static;
			grid-column: 2;
			grid-row: 2;
			justify-self: end;
		}

		.study,
		.contact-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 640px) {
		.hero-strip {
			padding-top: 14px;
		}

		.hero-strip .data {
			font-size: 0.8125rem;
		}

		.hero-grid {
			gap: 20px;
			padding-top: 16px;
		}

		.specimen-media {
			width: min(58vw, 230px);
		}

		.specimen figcaption {
			font-size: 0.8125rem;
		}

		h1 {
			font-size: clamp(2.2rem, 10.4vw, 2.6rem);
		}

		.lede {
			margin-top: 16px;
			font-size: 1.0625rem;
		}

		.hero-actions {
			gap: 10px;
			margin-top: 24px;
		}

		.hero-actions .button {
			flex: 1 1 auto;
			padding: 0 16px;
		}

		.caption {
			grid-template-columns: 1fr;
		}

		.caption-description {
			grid-column: 1;
			grid-row: auto;
		}

		.readouts {
			grid-template-columns: 1fr;
		}

		.readouts div:nth-child(2) {
			border-top: 0;
		}

		.tool {
			grid-template-columns: 48px minmax(0, 1fr) 20px;
			gap: 16px;
			padding-inline: 0;
		}

		.tool-logo {
			width: 48px;
			height: 48px;
		}

		.tool-desc {
			grid-column: 1 / -1;
		}

		.people {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 32px 16px;
		}

		.roster {
			grid-template-columns: 1fr;
		}

		.reference,
		.timeline article {
			grid-template-columns: 1fr;
			gap: 6px;
		}
	}
</style>
