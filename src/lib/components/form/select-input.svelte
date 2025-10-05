<script lang="ts">
	import * as Select from '$lib/components/ui/select/index.js';
	import Label from '../ui/label/label.svelte';
	import Input from '../ui/input/input.svelte';
	import { Search } from '@lucide/svelte/icons';

	interface Props {
		value?: string;
		data: { value: any; label: string }[];
		name: string;
		placeholder?: string;
		searchPlaceholder?: string;
		disabled?: boolean;
	}

	let {
		value = $bindable(''),
		data,
		name,
		placeholder = '',
		searchPlaceholder = 'Pesquisar...',
		disabled = false
	}: Props = $props();

	// Estado para o termo de pesquisa
	let searchTerm = $state('');

	// Filtrar os dados com base no termo de pesquisa
	const filteredData = $derived(
		data.filter((item) => item.label.toLowerCase().includes(searchTerm.toLowerCase()))
	);

	const triggerContent = $derived(
		data.find((f: any) => f.value === value)?.label ?? 'Selecione um item'
	);
</script>

<Label for={name}>{placeholder}</Label>
<Select.Root type="single" {name} bind:value {disabled}>
	<Select.Trigger class="w-full">
		{triggerContent}
	</Select.Trigger>
	<Select.Content>
		<div class="sticky top-0 border-b bg-background p-2">
			<div class="relative">
				<Search class="absolute top-2.5 left-2 size-4 text-muted-foreground" />
				<Input bind:value={searchTerm} placeholder={searchPlaceholder} class="pl-8" />
			</div>
		</div>
		<Select.Group>
			{#each filteredData as item (item.value)}
				<Select.Item value={item.value} label={item.label}>
					{item.label}
				</Select.Item>
			{:else}
				<Select.Label>Nenhum item encontrado</Select.Label>
			{/each}
		</Select.Group>
	</Select.Content>
</Select.Root>
