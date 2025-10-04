<script lang="ts">
	import { page } from '$app/stores';
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import CasosPorBairroChart from '$lib/components/casos-por-bairro-chart.svelte';

	// Dados do dashboard
	const { data } = $props();
	const dashboardData = data.dashboardData;
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold">Dashboard de Vigilância Epidemiológica</h1>
	</div>

	{#if dashboardData}
		<!-- Resumo dos casos -->
		<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
			<Card>
				<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
					<CardTitle class="text-sm font-medium">Total de Casos</CardTitle>
				</CardHeader>
				<CardContent>
					<div class="text-2xl font-bold">{dashboardData.totalCasos}</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
					<CardTitle class="text-sm font-medium">Casos Ativos</CardTitle>
				</CardHeader>
				<CardContent>
					<div class="text-2xl font-bold text-blue-600">{dashboardData.casosAtivos}</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
					<CardTitle class="text-sm font-medium">Casos Curados</CardTitle>
				</CardHeader>
				<CardContent>
					<div class="text-2xl font-bold text-green-600">{dashboardData.casosCurados}</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
					<CardTitle class="text-sm font-medium">Óbitos</CardTitle>
				</CardHeader>
				<CardContent>
					<div class="text-2xl font-bold text-red-600">{dashboardData.casosObitos}</div>
				</CardContent>
			</Card>
		</div>

		<!-- Estatísticas adicionais -->
		<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
			<Card>
				<CardHeader>
					<CardTitle>Casos Registrados Hoje</CardTitle>
				</CardHeader>
				<CardContent>
					<div class="text-3xl font-bold">{dashboardData.casosHoje}</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Contactos</CardTitle>
				</CardHeader>
				<CardContent class="space-y-2">
					<div class="flex justify-between">
						<span>Em Monitoramento:</span>
						<Badge variant="secondary">{dashboardData.contactosMonitoramento}</Badge>
					</div>
					<div class="flex justify-between">
						<span>Confirmados:</span>
						<Badge>{dashboardData.contactosConfirmados}</Badge>
					</div>
					<div class="flex justify-between">
						<span>Descartados:</span>
						<Badge variant="outline">{dashboardData.contactosDescartados}</Badge>
					</div>
				</CardContent>
			</Card>
		</div>

		<!-- Gráfico de casos por bairro -->
		<Card>
			<CardHeader>
				<CardTitle>Distribuição de Casos por Bairro</CardTitle>
			</CardHeader>
			<CardContent>
				<CasosPorBairroChart chartData={dashboardData.casosPorBairro} />
			</CardContent>
		</Card>
	{:else}
		<div class="py-10 text-center">
			<p>Erro ao carregar os dados do dashboard.</p>
		</div>
	{/if}
</div>
