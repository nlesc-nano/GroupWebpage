import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_SITE_URL: {
		public: true,
		static: true,
		description:
			'Public production origin (for example https://infantelab.com), used for canonical links and the social-media preview image. No trailing slash needed.',
		schema: (value) => value?.trim().replace(/\/+$/, '') || undefined
	}
});
