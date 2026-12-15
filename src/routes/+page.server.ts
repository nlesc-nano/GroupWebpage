import rawPublications from '#lib/content/publications.json';
import type { PublicationRecord } from '#lib/content/publicationTypes.ts';
import type { PageServerLoad } from './$types';

// The home page shows only the highlighted papers and the total, so only those go to the browser
// (not the whole publication list, which only the publications page needs).
export const load: PageServerLoad = () => {
	const publications = rawPublications as PublicationRecord[];
	return {
		highlightedPublications: publications.filter((publication) => publication.highlighted),
		publicationCount: publications.length
	};
};
