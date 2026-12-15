<script lang="ts">
	import { resolve, asset } from '$app/paths';
	import { group, logos } from '#lib/content/site.ts';

	let { currentPage = 'home' }: { currentPage?: 'home' | 'publications' } = $props();
</script>

<footer class="site-footer">
	<div>
		<p class="footer-name">{group.name}</p>
		<p>{group.affiliation}</p>
	</div>
	<div class="footer-logos" aria-label="Affiliations">
		{#each logos as logo}
			{#if logo.href}
				<a href={logo.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${logo.name} website`}>
					<img src={asset(logo.src)} alt={logo.alt} loading="lazy" />
				</a>
			{:else}
				<img src={asset(logo.src)} alt={logo.alt} loading="lazy" />
			{/if}
		{/each}
	</div>
	<div class="footer-top">
		<span>{group.shortName} · {group.location}</span>
		{#if currentPage === 'home'}
			<a href="#main-content">Back to top</a>
		{:else}
			<a href={resolve('/')}>Home</a>
		{/if}
	</div>
</footer>
