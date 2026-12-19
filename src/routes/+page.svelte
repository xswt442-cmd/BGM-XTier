<script lang="ts">
	import Entry from '$lib/components/Entry.svelte';
	import StatusBar from '$lib/components/StatusBar.svelte';
	import { m } from '$lib/paraglide/messages';

	import { tierData } from '$lib/states/tierData.svelte';
	import { searchPool } from '$lib/states/searchPool.svelte';
	import { tick } from 'svelte';

	let started = $state(false);
	async function start() {
		started = true;
		await tick();
		document.getElementById('search-keyword')?.focus({ preventScroll: true });
	}
</script>

<div class="machine" class:started>
	<div class="mast">
		<h1 class="font-pixel neon-text">BGM-XTIER</h1>
		{#if !started}
			<p class="font-pixel">{m.app_description()}</p>
		{/if}
	</div>
	{#if !started}
		<div class="menu font-pixel">
			{#if tierData.hasDraft}
				<a href="/tier?draft=1"
					>{m.continue_draft()}
					{#if tierData.draftSavedAt}<small>{new Date(tierData.draftSavedAt).toLocaleString()}</small>{/if}</a
				>
			{/if}
			<button onclick={start}
				>{m.press_start()}
				{#if searchPool.items.length}<small>{m.ranking_summary({ count: searchPool.items.length })}</small>{/if}
			</button>
		</div>
	{/if}
	<div class="controls"><StatusBar centered /></div>
	{#if started}
		<section class="console-window pixel-border pixel-shadow">
			<div class="strip font-pixel"><span aria-hidden="true">▶</span> SELECT <i></i></div>
			<div class="p-3 sm:p-5"><Entry /></div>
		</section>
	{/if}
</div>

<style>
	.machine {
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 32px 14px;
		gap: clamp(28px, 6vh, 64px);
		border-block: 4px double var(--border);
	}
	.mast {
		text-align: center;
		max-width: 100%;
	}
	h1 {
		position: relative;
		background: linear-gradient(#ffda69 0 8%, #ffad31 8% 54%, #ff8c29 54% 92%, #ed671f 92%);
		color: #292138;
		border: 3px solid #362638;
		box-shadow:
			0 5px #a44a30,
			0 8px #362638,
			5px 11px #31234433;
		line-height: 1.25;
		font-size: clamp(19px, 6.6vw, 52px);
		padding: 0.46em 0.68em;
		text-shadow: 0 0.07em #ffe392;
	}
	h1::before,
	h1::after {
		content: '';
		position: absolute;
		top: 43%;
		width: 0.16em;
		height: 0.16em;
		background: #fff5ca;
		box-shadow: 0 0.05em #854028;
	}
	h1::before {
		left: 0.24em;
	}
	h1::after {
		right: 0.24em;
	}
	p {
		margin-top: 30px;
		font-size: clamp(9px, 1.1vw, 13px);
		line-height: 2;
	}
	.menu {
		width: min(100%, 345px);
		display: grid;
		gap: 6px;
		border: 2px solid var(--border);
		padding: 7px;
		background: var(--card);
		box-shadow: 4px 4px var(--border);
	}
	.menu :is(button, a) {
		padding: 15px 18px 15px 38px;
		font-size: clamp(11px, 3.4vw, 15px);
		position: relative;
		text-align: left;
		cursor: pointer;
		line-height: 1.65;
	}
	.menu :is(button, a):is(:hover, :focus-visible),
	.menu:not(:has(:hover, :focus-visible)) > :first-child {
		color: var(--primary-foreground);
		background: var(--primary);
	}
	.menu :is(button, a):is(:hover, :focus-visible)::before,
	.menu:not(:has(:hover, :focus-visible)) > :first-child::before {
		content: '▶';
		position: absolute;
		left: 13px;
		animation: cursor 1.2s steps(2) infinite;
	}
	@keyframes cursor {
		50% {
			transform: translateX(3px);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.menu :is(button, a)::before {
			animation: none !important;
		}
	}
	small {
		display: block;
		font-size: 10px;
		margin-top: 6px;
	}
	.controls {
		max-width: 100%;
	}
	.started {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		align-content: start;
		gap: 22px 14px;
		max-width: 1100px;
		margin: auto;
		border: none;
		padding-top: 22px;
	}
	.started h1 {
		font-size: 16px;
	}
	.started .controls {
		justify-self: end;
	}
	.console-window {
		grid-column: 1/-1;
		min-width: 0;
		background: color-mix(in srgb, var(--card) 96%, transparent);
	}
	.strip {
		display: flex;
		align-items: center;
		gap: 12px;
		background: var(--border);
		color: var(--card);
		padding: 9px 14px;
		font-size: 11px;
	}
	.strip i {
		height: 7px;
		flex: 1;
		border-block: 2px solid currentColor;
		opacity: 0.6;
	}
	.console-window :global([role='tab'][aria-selected='true'])::before {
		content: '';
		display: inline-block;
		border: 5px solid transparent;
		border-left-color: currentColor;
		font-size: 9px;
	}
	.console-window :global(button) {
		border-radius: 2px;
	}
	.console-window :global(button:not(:disabled):active) {
		translate: 1px 1px;
	}
	@media (max-width: 940px) {
		.started {
			display: flex;
			justify-content: flex-start;
			gap: 16px;
		}
		.started .console-window {
			width: 100%;
		}
		.started h1 {
			font-size: 13px;
		}
	}
	@media (max-width: 600px) {
		.started {
			display: grid;
			grid-template-columns: minmax(0, 1fr) auto;
			gap: 14px 8px;
			padding-top: 12px;
		}
		.started .mast {
			justify-self: start;
		}
		.started .controls:has(:global(.visual-axes.open)) {
			grid-column: 1/-1;
			justify-self: stretch;
		}
		.started .controls :global(.visual-axes:not(.open)) {
			display: none;
		}
		.started .controls :global(button[aria-expanded]) {
			min-height: 44px;
		}
		.controls :global(.visual-axes.open) {
			display: flex;
			flex-wrap: wrap;
			justify-content: center;
			gap: 4px;
		}
		.console-window :global([data-testid='ranking-pool-dock'] button) {
			min-height: 40px;
		}

		.controls :global(button > span) {
			font-size: 9px;
			padding-inline: 4px;
		}
		.controls :global(button > span > span:first-child) {
			display: none;
		}
		.console-window :global([role='tab']) {
			font-size: 9px;
			padding: 2px;
		}
		.console-window :global([role='tab'][aria-selected='true'])::before {
			display: none;
		}
	}
</style>
