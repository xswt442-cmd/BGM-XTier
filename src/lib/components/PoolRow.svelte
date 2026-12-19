<script lang="ts">
	import { getLocale } from '$lib/paraglide/runtime';
	import ItemCard from '$lib/components/ItemCard.svelte';
	import { Button } from '$lib/components/ui/button';
	import { m } from '$lib/paraglide/messages';
	import type { ItemData } from '$lib/schemas/item';

	// 检索池 / 排名池单行：复选框 + 卡片 + 名称 + 操作按钮。
	let {
		item,
		checked,
		onToggle,
		actionLabel,
		actionVariant = 'outline',
		onAction,
		testid,
	}: {
		item: ItemData;
		checked: boolean;
		onToggle: () => void;
		actionLabel: string;
		actionVariant?: 'outline' | 'secondary' | 'destructive';
		onAction: () => void;
		testid: string;
	} = $props();
	const name = $derived(getLocale() === 'zh' && item.name_cn ? item.name_cn : item.name);
</script>

<div
	class="pixel-border flex h-32 min-w-0 items-center gap-2 bg-card p-1.5 focus-within:border-primary hover:border-primary"
	class:ring-2={checked}
	class:ring-primary={checked}
	data-testid={testid}
	data-platform={item.platform}
>
	<input
		type="checkbox"
		class="h-4 w-4 shrink-0 accent-primary"
		aria-label={m.pool_select_item({ name: item.name_cn || item.name })}
		{checked}
		onchange={onToggle}
	/>
	<ItemCard {item} titleMode="cover" />
	<div class="min-w-0 flex-1">
		<span class="line-clamp-2 break-words text-base font-bold" title={name}>{name}</span>
		<span class="mt-1 block text-sm text-muted-foreground"
			>{[item.platform, item.air_date?.slice(0, 4)].filter(Boolean).join(' · ')}</span
		>
	</div>
	<Button variant={actionVariant} size="sm" class="font-pixel text-[10px] min-h-11 px-2" onclick={onAction}>
		{actionLabel}
	</Button>
</div>
