// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			/** Title and description for the <head>, link previews and search results (see +layout.svelte). */
			meta?: { title?: string; description?: string };
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
