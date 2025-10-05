<script lang="ts">
	import * as Select from '$lib/components/ui/select/index.js';
	import Label from '../ui/label/label.svelte';

	interface Props {
		value?: string;
		data: { value: string; label: string }[];
		name: string;
		placeholder?: string;
	}

	let { value = $bindable(''), data, name, placeholder = '' }: Props = $props();

	const triggerContent = $derived(
		data.find((f: any) => f.value === value)?.label ?? 'Selecione um item'
	);
</script>

<Label for={name}>{placeholder}</Label>
<Select.Root type="single" {name} bind:value>
	<Select.Trigger class="w-full">
		{triggerContent}
	</Select.Trigger>
	<Select.Content>
		<Select.Group>
			<Select.Label>{placeholder}</Select.Label>
			{#each data as item (item.value)}
				<Select.Item value={item.value} label={item.label}>
					{item.label}
				</Select.Item>
			{/each}
		</Select.Group>
	</Select.Content>
</Select.Root>
