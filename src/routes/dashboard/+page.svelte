<script lang="ts">
	import { page } from '$app/stores';
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import CasosPorBairroChart from '$lib/components/casos-por-bairro-chart.svelte';

	// Dados do dashboard
	const { data } = $props();
	const dashboardData = data.dashboardData;
	const casosPorBairro = data.casosPorBairro;

	let statusData = [
		{ label: 'Total de Casos', value: dashboardData?.totalCasos, color: '' },
		{ label: 'Casos Activos', value: dashboardData?.casosAtivos, color: 'text-blue-600' },
		{ label: 'Casos Recuperados', value: dashboardData?.casosCurados, color: 'text-green-600' },
		{ label: 'Óbitos', value: dashboardData?.casosObitos, color: 'text-red-600' }
	];

	let status24h = [
		{ label: 'Activos', value: dashboardData?.hoje.ativo, color: 'text-blue-600' },
		{ label: 'Recuperados', value: dashboardData?.hoje.curado, color: 'text-green-600' },
		{ label: 'Óbitos', value: dashboardData?.hoje.obito, color: 'text-red-600' }
	];
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold uppercase">Vigilância Epidemiológica (Cólera)</h1>
	</div>

	{#if dashboardData}
		<!-- Resumo dos casos -->
		<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
			{#each statusData as status}
				<Card>
					<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle class="text-sm font-medium">{status.label}</CardTitle>
					</CardHeader>
					<CardContent>
						<div class="text-2xl font-bold {status.color}">{status.value}</div>
					</CardContent>
				</Card>
			{/each}
		</div>

		<!-- Estatísticas adicionais -->
		<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
			<Card>
				<CardHeader>
					<CardTitle>Últimas 24h: {dashboardData.hoje.total} casos</CardTitle>
				</CardHeader>
				<CardContent>
					<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
						{#each status24h as status}
							<Card>
								<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle class="text-sm font-medium">{status.label}</CardTitle>
								</CardHeader>
								<CardContent>
									<div class="text-2xl font-bold {status.color}">{status.value}</div>
								</CardContent>
							</Card>
						{/each}
					</div></CardContent
				>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Total de Contactos {dashboardData.totalContacto}</CardTitle>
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

		<!-- Tabela de casos por bairro -->
		<Card>
			<CardHeader>
				<CardTitle>Detalhamento por Bairro</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="space-y-4">
					{#each casosPorBairro as bairro}
						<div class="flex items-center justify-between border border-gray-300 p-2">
							<span>{bairro.nome}</span>
							<div class="grid grid-cols-4 gap-4">
								<div class="flex flex-col items-center">
									<span class="mr-2">Activos: {bairro.ativo}</span>
									<div class="h-2.5 w-32 rounded-full bg-gray-200">
										<div
											class="h-2.5 rounded-full bg-orange-600"
											style={`width: ${dashboardData.casosAtivos > 0 ? (bairro.ativo / dashboardData.casosAtivos) * 100 : 0}%`}
										></div>
									</div>
								</div>
								<div class="flex flex-col items-center">
									<span class="mr-2">Recuperados: {bairro.curado}</span>
									<div class="h-2.5 w-32 rounded-full bg-gray-200">
										<div
											class="h-2.5 rounded-full bg-green-600"
											style={`width: ${dashboardData.casosCurados > 0 ? (bairro.curado / dashboardData.casosCurados) * 100 : 0}%`}
										></div>
									</div>
								</div>
								<div class="flex flex-col items-center">
									<span class="mr-2">Obitos: {bairro.obito}</span>
									<div class="h-2.5 w-32 rounded-full bg-gray-200">
										<div
											class="h-2.5 rounded-full bg-red-600"
											style={`width: ${dashboardData.casosObitos > 0 ? (bairro.obito / dashboardData.casosObitos) * 100 : 0}%`}
										></div>
									</div>
								</div>
								<div class="flex flex-col items-center">
									<span class="mr-2">Total: {bairro.total}</span>
									<div class="h-2.5 w-32 rounded-full bg-gray-200">
										<div
											class="h-2.5 rounded-full bg-blue-600"
											style={`width: ${dashboardData.totalCasos > 0 ? (bairro.total / dashboardData.totalCasos) * 100 : 0}%`}
										></div>
									</div>
								</div>
							</div>
						</div>
					{:else}
						<p>Nenhum caso registrado por bairro.</p>
					{/each}
				</div>
			</CardContent>
		</Card>
	{:else}
		<div class="py-10 text-center">
			<p>Erro ao carregar os dados do relatório.</p>
		</div>
	{/if}
</div>
