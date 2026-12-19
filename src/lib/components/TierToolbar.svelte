<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import {
		DropdownMenu,
		DropdownMenuTrigger,
		DropdownMenuItem,
		DropdownMenuLabel,
		DropdownMenuSeparator,
	} from '$lib/components/ui/dropdown-menu';
	import { m } from '$lib/paraglide/messages';

	// 会话工具，实际的暂存、分享及导出操作由页面提供。
	let {
		hasSessionItems,
		copied,
		importing,
		isExporting,
		onSaveDraft,
		onShare,
		onExit,
		onImport,
		onExportJson,
		onExportText,
		onExportImage,
	}: {
		hasSessionItems: boolean;
		copied: boolean;
		importing: boolean;
		isExporting: boolean;
		onSaveDraft: () => void;
		onShare: () => void;
		onExit: () => void;
		onImport: () => void;
		onExportJson: () => void;
		onExportText: (format: 'markdown' | 'bbcode') => void;
		onExportImage: (format: 'png' | 'svg', skipEmpty?: boolean) => void;
	} = $props();
</script>

<div class="tier-tools grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center" data-export-exclude>
	<Button variant="outline" class="font-pixel h-11 rounded-none text-[10px] sm:h-9" onclick={onSaveDraft}>
		{m.save_draft()}
	</Button>
	<Button
		class="font-pixel h-11 rounded-none text-[10px] text-black hover:opacity-85 sm:h-9"
		style="background-color: var(--chart-3)"
		onclick={onShare}
		disabled={!hasSessionItems}
	>
		{copied ? m.share_copied() : m.share_tier()}
	</Button>
	<DropdownMenu>
		<DropdownMenuTrigger>
			{#snippet child({ props })}
				<Button
					class="font-pixel inline-flex rounded-none h-11 items-center justify-center gap-1 text-[10px] text-black transition-opacity hover:opacity-85 disabled:pointer-events-none disabled:opacity-50 sm:h-9"
					style="background-color: var(--chart-5)"
					disabled={isExporting}
					{...props}
				>
					{isExporting ? m.exporting_image() : m.export_menu()}
					<span class="icon-[pixelarticons--chevron-down] h-3.5 w-3.5"></span>
				</Button>
			{/snippet}
		</DropdownMenuTrigger>
		{#snippet content()}
			<DropdownMenuLabel class="font-normal opacity-70">{m.export_group_image()}</DropdownMenuLabel>
			<DropdownMenuItem onSelect={() => onExportImage('png')}>{m.export_png_all()}</DropdownMenuItem>
			<DropdownMenuItem onSelect={() => onExportImage('png', true)}>
				{m.export_png_skip_empty()}
			</DropdownMenuItem>
			<DropdownMenuItem onSelect={() => onExportImage('svg')}>{m.export_svg_all()}</DropdownMenuItem>
			<DropdownMenuSeparator />
			<DropdownMenuLabel class="font-normal opacity-70">{m.export_group_data()}</DropdownMenuLabel>
			<DropdownMenuItem onSelect={onExportJson}>{m.export_tier()}</DropdownMenuItem>
			<DropdownMenuItem onSelect={() => onExportText('markdown')}>{m.export_markdown()}</DropdownMenuItem>
			<DropdownMenuItem onSelect={() => onExportText('bbcode')}>{m.export_bbcode()}</DropdownMenuItem>
		{/snippet}
	</DropdownMenu>
	<DropdownMenu>
		<DropdownMenuTrigger>
			{#snippet child({ props })}
				<Button variant="outline" class="font-pixel h-11 rounded-none text-[10px] sm:h-9" {...props}
					>{m.tier_more()} ▾</Button
				>
			{/snippet}
		</DropdownMenuTrigger>
		{#snippet content()}
			<DropdownMenuItem disabled={importing} onSelect={onImport}
				>{importing ? m.importing() : m.import_tier()}</DropdownMenuItem
			>
			<DropdownMenuSeparator />
			<DropdownMenuItem onSelect={onExit}>{m.exit_tier()}</DropdownMenuItem>
		{/snippet}
	</DropdownMenu>
</div>
