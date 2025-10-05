<script lang="ts">
	import CalendarIcon from '@lucide/svelte/icons/calendar';
	import {
		CalendarDate,
		DateFormatter,
		type DateValue,
		getLocalTimeZone,
		today
	} from '@internationalized/date';
	import { cn } from '$lib/utils.js';
	import { buttonVariants } from '$lib/components/ui/button/index.js';
	import { Calendar } from '$lib/components/ui/calendar/index.js';
	import * as Popover from '$lib/components/ui/popover/index.js';
	import Label from '../ui/label/label.svelte';

	interface Props {
		name: string;
		value: string;
		placeholder: string;
	}

	let { name, value = $bindable(''), placeholder }: Props = $props();

	const df = new DateFormatter('pt', {
		dateStyle: 'long'
	});

	let valueDate = $state<DateValue | undefined>();
	let contentRef = $state<HTMLElement | null>(null);

	$effect(() => {
		value = valueDate?.toString()!;
	});
</script>

<Label for={name}>{placeholder}</Label>
<Popover.Root>
	<Popover.Trigger
		class={cn(
			buttonVariants({
				variant: 'outline',
				class: 'w-full justify-start text-left font-normal'
			}),
			!valueDate && 'text-muted-foreground'
		)}
	>
		<CalendarIcon />
		{valueDate ? df.format(valueDate.toDate(getLocalTimeZone())) : 'Selecione uma data'}
	</Popover.Trigger>
	<Popover.Content bind:ref={contentRef} class="w-auto p-0">
		<Calendar
			type="single"
			bind:value={valueDate}
			minValue={new CalendarDate(1900, 1, 1)}
			maxValue={today(getLocalTimeZone())}
		/>
	</Popover.Content>
</Popover.Root>

<input type="hidden" {name} bind:value />
