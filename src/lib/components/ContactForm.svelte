<script lang="ts">
	import { contactForm, group } from '#lib/content/site.ts';

	let firstName = $state('');
	let lastName = $state('');
	let institute = $state('');
	let email = $state('');
	let message = $state('');
	// Spam trap: people never see this field, so only bots fill it in.
	let website = $state('');
	let status: 'idle' | 'submitting' | 'success' | 'error' = $state('idle');

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		if (website) {
			// A bot filled in the hidden field: act as if it worked, but send nothing.
			status = 'success';
			return;
		}

		status = 'submitting';

		try {
			const response = await fetch(
				`${contactForm.apiHost}/api/v1/client/${contactForm.workspaceId}/responses`,
				{
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({
						surveyId: contactForm.surveyId,
						finished: true,
						data: {
							// Contact Info card expects [firstName, lastName, email, phone, company].
							[contactForm.contactInfoQuestionId]: [firstName, lastName, email, '', institute],
							[contactForm.messageQuestionId]: message
						}
					})
				}
			);

			if (response.ok) {
				status = 'success';
				firstName = '';
				lastName = '';
				institute = '';
				email = '';
				message = '';
			} else {
				status = 'error';
			}
		} catch {
			status = 'error';
		}
	}
</script>

<form class="contact-form" onsubmit={handleSubmit}>
	<div class="trap" aria-hidden="true">
		<label>
			<span>Website</span>
			<input type="text" name="website" bind:value={website} tabindex="-1" autocomplete="off" />
		</label>
	</div>
	<div class="form-row">
		<label>
			<span>First name</span>
			<input type="text" name="firstName" bind:value={firstName} required autocomplete="given-name" />
		</label>
		<label>
			<span>Surname</span>
			<input type="text" name="lastName" bind:value={lastName} required autocomplete="family-name" />
		</label>
	</div>
	<label>
		<span>Institute</span>
		<input type="text" name="institute" bind:value={institute} required autocomplete="organization" />
	</label>
	<label>
		<span>Your email</span>
		<input type="email" name="email" bind:value={email} required autocomplete="email" />
	</label>
	<label>
		<span>Message</span>
		<textarea name="message" bind:value={message} rows="5" required></textarea>
	</label>

	<button class="submit-button" type="submit" disabled={status === 'submitting'}>
		{status === 'submitting' ? 'Sending…' : "Let's Collaborate !"}
	</button>

	{#if status === 'success'}
		<p class="form-status success" role="status">Thanks — your message has been sent.</p>
	{:else if status === 'error'}
		<p class="form-status error" role="alert">
			Something went wrong sending your message. Please try again or email
			<a href={`mailto:${group.email}`}>{group.email}</a> directly.
		</p>
	{/if}
</form>

<style>
	.contact-form {
		display: grid;
		gap: 18px;
		padding: clamp(24px, 3vw, 36px);
		border: 1px solid var(--rule);
		background: var(--paper);
	}

	.form-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 18px;
	}

	.trap {
		position: absolute;
		left: -10000px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}

	label {
		display: grid;
		gap: 6px;
		color: var(--ink-2);
		font-size: var(--small);
		font-weight: 700;
	}

	input,
	textarea {
		width: 100%;
		min-height: 48px;
		border: 1px solid var(--rule-2);
		border-radius: 2px;
		padding: 11px 14px;
		background: var(--surface);
		color: var(--ink);
		font-size: 1.0625rem;
		font-weight: 400;
		resize: vertical;
		transition: border-color 160ms var(--ease-out);
	}

	input:hover,
	textarea:hover {
		border-color: var(--ink-3);
	}

	input:focus-visible,
	textarea:focus-visible {
		border-color: var(--ink);
		outline: 2px solid var(--ring);
		outline-offset: 1px;
	}

	.submit-button {
		justify-self: start;
		min-width: 220px;
		min-height: 52px;
		margin-top: 6px;
		border: none;
		border-radius: 2px;
		padding: 0 28px;
		background: var(--ink);
		color: var(--on-ink);
		font-size: 1.0625rem;
		font-weight: 700;
		cursor: pointer;
		transition: background-color 180ms var(--ease-out);
	}

	.submit-button:hover:not(:disabled) {
		background: var(--ink-hover);
	}

	.submit-button:disabled {
		opacity: 0.6;
		cursor: progress;
	}

	.form-status {
		margin: 0;
		padding: 12px 14px;
		border: 1px solid var(--rule);
		background: var(--surface);
		font-size: var(--small);
		font-weight: 700;
	}

	.form-status.success {
		color: var(--ink);
	}

	.form-status.error {
		border-color: var(--signal-ink);
		color: var(--signal-ink);
	}

	@media (max-width: 640px) {
		.form-row {
			grid-template-columns: 1fr;
		}

		.submit-button {
			width: 100%;
		}
	}
</style>
