<script lang="ts">
	import { scaleBand } from 'd3-scale';
	import { BarChart, type ChartContextValue } from 'layerchart';
	import TrendingUpIcon from '@lucide/svelte/icons/trending-up';
	import * as Chart from '$lib/components/ui/chart/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import { cubicInOut } from 'svelte/easing';

	interface ChartData {
		bairro: string;
		ativo: number;
		curado: number;
		obito: number;
		total: number;
	}

	interface Props {
		chartData: ChartData[];
	}

	let { chartData }: Props = $props();

	const chartConfig = {
		total: { label: 'Total', color: 'var(--chart-1)' },
		ativo: { label: 'Ativo', color: 'var(--chart-2)' },
		curado: { label: 'Recuperado', color: 'var(--chart-3)' },
		obito: { label: 'Obito', color: 'var(--chart-4)' }
	} satisfies Chart.ChartConfig;

	let context = $state<ChartContextValue>();
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Distribuição de Casos Por Bairro</Card.Title>
	</Card.Header>
	<Card.Content>
		<Chart.Container config={chartConfig}>
			<BarChart
				bind:context
				data={chartData}
				xScale={scaleBand().padding(0.4)}
				x="bairro"
				axis="x"
				yDomain={[0, null]}
				yNice={4}
				series={[
					{ key: 'total', label: 'Total', color: chartConfig.total.color },
					{ key: 'ativo', label: 'Ativo', color: chartConfig.ativo.color },
					{ key: 'curado', label: 'Recuperado', color: chartConfig.curado.color },
					{ key: 'obito', label: 'Obito', color: chartConfig.obito.color }
				]}
				x1Scale={scaleBand().paddingInner(0.2)}
				seriesLayout="group"
				rule={false}
				props={{
					bars: {
						stroke: 'none',
						strokeWidth: 0,
						rounded: 'none',
						// use the height of the chart to animate the bars
						initialY: context?.height,
						initialHeight: 0,
						motion: {
							y: { type: 'tween', duration: 500, easing: cubicInOut },
							height: { type: 'tween', duration: 500, easing: cubicInOut }
						}
					},
					highlight: { area: { fill: 'none' } },
					yAxis: { format: 'metric' }
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip indicator="dashed" />
				{/snippet}
			</BarChart>
		</Chart.Container>
	</Card.Content>
</Card.Root>
