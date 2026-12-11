import { group } from '#lib/content/site.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	meta: {
		title: `Publications | ${group.shortName}`,
		description:
			"Ivan Infante's publication record: papers on colloidal quantum dots, computational nanochemistry, and machine learning, grouped by year."
	}
});
