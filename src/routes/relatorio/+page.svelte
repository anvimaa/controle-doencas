<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { exportToExcel, exportToPDF, type ExportColumn } from '$lib/utils/exportUtils';
	import type { Caso, Bairro, Contacto, Status } from '@prisma/client';
	import { Button } from '$lib/components/ui/button';
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Tabs, TabsContent, TabsList, TabsTrigger } from '$lib/components/ui/tabs';

	let { data } = $props();

	let casos: (Caso & { bairro: Bairro })[] = $state([]);
	let bairros: (Bairro & { casos: { status: Status }[] })[] = $state([]);
	let contactos: (Contacto & { caso: Caso & { bairro: Bairro } })[] = $state([]);

	casos = data.casos || [];
	bairros = data.bairros || [];
	contactos = data.contactos || [];

	const bairrosData = $derived(
		bairros.map((b, i) => {
			return {
				id: ++i,
				nome: b.nome,
				populacao: b.populacao,
				total: b.casos.length,
				ativo: b.casos.filter((b) => b.status === 'ativo').length,
				curado: b.casos.filter((b) => b.status === 'curado').length,
				obito: b.casos.filter((b) => b.status === 'obito').length
			};
		})
	);

	// Export cases to Excel
	function exportCasosToExcel() {
		const columns: ExportColumn[] = [
			{ header: 'ID', key: 'id', width: 10 },
			{ header: 'Nome', key: 'nome', width: 25 },
			{ header: 'Telefone', key: 'telefone', width: 15 },
			{ header: 'Data Notificação', key: 'dataNotificacao', width: 20 },
			{ header: 'Status', key: 'status', width: 15 },
			{ header: 'Bairro', key: 'bairro.nome', width: 20 },
			{ header: 'Observações', key: 'observacoes', width: 30 }
		];

		exportToExcel(casos, columns, 'relatorio-casos', 'Casos');
	}

	// Export cases to PDF
	function exportCasosToPDF() {
		const columns: ExportColumn[] = [
			{ header: 'ID', key: 'id' },
			{ header: 'Nome', key: 'nome' },
			{ header: 'Telefone', key: 'telefone' },
			{ header: 'Data Notificação', key: 'dataNotificacao' },
			{ header: 'Status', key: 'status' },
			{ header: 'Bairro', key: 'bairro.nome' }
		];

		exportToPDF(casos, columns, 'relatorio-casos', 'Relatório de Casos');
	}

	// Export bairro to Excel
	function exportBairrosToExcel() {
		const columns: ExportColumn[] = [
			{ header: 'N/ORD', key: 'id', width: 10 },
			{ header: 'Nome', key: 'nome', width: 30 },
			{ header: 'População', key: 'populacao', width: 15 },
			{ header: 'Activos', key: 'ativo', width: 15 },
			{ header: 'Recuperados', key: 'curado', width: 15 },
			{ header: 'Obitos', key: 'obito', width: 15 },
			{ header: 'Total de Casos', key: 'total', width: 15 }
		];

		exportToExcel(bairrosData, columns, 'relatorio-bairros', 'Bairros');
	}

	// Export bairro to PDF
	function exportBairrosToPDF() {
		const columns: ExportColumn[] = [
			{ header: 'N/ORD', key: 'id', width: 10 },
			{ header: 'Nome', key: 'nome', width: 30 },
			{ header: 'População', key: 'populacao', width: 15 },
			{ header: 'Activos', key: 'ativo', width: 15 },
			{ header: 'Recuperados', key: 'curado', width: 15 },
			{ header: 'Obitos', key: 'obito', width: 15 },
			{ header: 'Total de Casos', key: 'total', width: 15 }
		];

		exportToPDF(bairrosData, columns, 'relatorio-bairros', 'Relatório de Bairros');
	}

	// Export contacts to Excel
	function exportContactosToExcel() {
		const columns: ExportColumn[] = [
			{ header: 'ID', key: 'id', width: 10 },
			{ header: 'Nome', key: 'nome', width: 25 },
			{ header: 'Telefone', key: 'telefone', width: 15 },
			{ header: 'Data Registo', key: 'dataRegisto', width: 20 },
			{ header: 'Status', key: 'status', width: 15 },
			{ header: 'Caso ID', key: 'casoId', width: 10 },
			{ header: 'Caso Nome', key: 'caso.nome', width: 25 },
			{ header: 'Bairro', key: 'caso.bairro.nome', width: 20 }
		];

		exportToExcel(contactos, columns, 'relatorio-contactos', 'Contactos');
	}

	// Export contacts to PDF
	function exportContactosToPDF() {
		const columns: ExportColumn[] = [
			{ header: 'ID', key: 'id' },
			{ header: 'Nome', key: 'nome' },
			{ header: 'Telefone', key: 'telefone' },
			{ header: 'Data Registo', key: 'dataRegisto' },
			{ header: 'Status', key: 'status' },
			{ header: 'Caso', key: 'caso.nome' },
			{ header: 'Bairro', key: 'caso.bairro.nome' }
		];

		exportToPDF(contactos, columns, 'relatorio-contactos', 'Relatório de Contactos');
	}
</script>

<div class="container mx-auto py-8">
	<div class="mb-8">
		<h1 class="text-3xl font-bold">Relatórios</h1>
		<p class="text-muted-foreground">Exporte dados em formatos Excel e PDF</p>
	</div>

	<Tabs class="w-full" value="casos">
		<TabsList class="grid w-full grid-cols-3">
			<TabsTrigger value="casos">Casos</TabsTrigger>
			<TabsTrigger value="bairros">Bairros</TabsTrigger>
			<TabsTrigger value="contactos">Contactos</TabsTrigger>
		</TabsList>

		<TabsContent value="casos">
			<Card>
				<CardHeader>
					<CardTitle>Relatório de Casos ({casos.length})</CardTitle>
				</CardHeader>
				<CardContent class="space-y-4">
					<div class="flex flex-wrap gap-4">
						<Button onclick={exportCasosToExcel}>Exportar para Excel</Button>
						<Button variant="outline" onclick={exportCasosToPDF}>Exportar para PDF</Button>
					</div>
					<div class="rounded-md border">
						<div class="border-b p-4 font-medium">Lista de Casos</div>
						<div class="p-4">
							{#if casos.length > 0}
								<div class="overflow-x-auto">
									<table class="w-full">
										<thead>
											<tr class="border-b">
												<th class="px-4 py-2 text-left">ID</th>
												<th class="px-4 py-2 text-left">Nome</th>
												<th class="px-4 py-2 text-left">Telefone</th>
												<th class="px-4 py-2 text-left">Data</th>
												<th class="px-4 py-2 text-left">Status</th>
												<th class="px-4 py-2 text-left">Bairro</th>
											</tr>
										</thead>
										<tbody>
											{#each casos as caso}
												<tr class="border-b hover:bg-muted">
													<td class="px-4 py-2">{caso.id}</td>
													<td class="px-4 py-2">{caso.nome}</td>
													<td class="px-4 py-2">{caso.telefone || '-'}</td>
													<td class="px-4 py-2">
														{new Date(caso.dataNotificacao).toLocaleDateString()}
													</td>
													<td class="px-4 py-2">
														<span
															class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize
                                                            {caso.status === 'ativo'
																? 'bg-red-100 text-red-800'
																: caso.status === 'curado'
																	? 'bg-green-100 text-green-800'
																	: 'bg-gray-100 text-gray-800'}"
														>
															{caso.status}
														</span>
													</td>
													<td class="px-4 py-2">{caso.bairro.nome}</td>
												</tr>
											{/each}
										</tbody>
									</table>
								</div>
							{:else}
								<p class="py-4 text-center text-muted-foreground">Nenhum caso encontrado.</p>
							{/if}
						</div>
					</div>
				</CardContent>
			</Card>
		</TabsContent>

		<TabsContent value="bairros">
			<Card>
				<CardHeader>
					<CardTitle>Relatório de Bairros ({bairros.length})</CardTitle>
				</CardHeader>
				<CardContent class="space-y-4">
					<div class="flex flex-wrap gap-4">
						<Button onclick={exportBairrosToExcel}>Exportar para Excel</Button>
						<Button variant="outline" onclick={exportBairrosToPDF}>Exportar para PDF</Button>
					</div>
					<div class="rounded-md border">
						<div class="border-b p-4 font-medium">Lista de Bairros</div>
						<div class="p-4">
							{#if bairros.length > 0}
								<div class="overflow-x-auto">
									<table class="w-full">
										<thead>
											<tr>
												<th rowspan={2} class="border border-gray-300">N/ORD</th>
												<th rowspan={2} class="border border-gray-300">Nome</th>
												<th rowspan={2} class="border border-gray-300">População</th>
												<th class="border border-gray-300 text-center" colspan={4}>
													Resumo de Casos
												</th>
											</tr>
											<tr>
												<th class="border border-gray-300 text-center">Ativo</th>
												<th class="border border-gray-300 text-center">Recuperados</th>
												<th class="border border-gray-300 text-center">Obitos</th>
												<th class="border border-gray-300 text-center">Total</th>
											</tr>
										</thead>
										<tbody>
											{#each bairrosData as bairro}
												<tr class="border-b hover:bg-muted">
													<td class="px-4 py-2">{bairro.id}</td>
													<td class="px-4 py-2">{bairro.nome}</td>
													<td class="px-4 py-2">
														{bairro.populacao ? bairro.populacao.toLocaleString() : '-'}
													</td>
													<td class="px-4 py-2">{bairro.ativo}</td>
													<td class="px-4 py-2">{bairro.curado}</td>
													<td class="px-4 py-2">{bairro.obito}</td>
													<td class="px-4 py-2">{bairro.total}</td>
												</tr>
											{/each}
										</tbody>
									</table>
								</div>
							{:else}
								<p class="py-4 text-center text-muted-foreground">Nenhum bairro encontrado.</p>
							{/if}
						</div>
					</div>
				</CardContent>
			</Card>
		</TabsContent>

		<TabsContent value="contactos">
			<Card>
				<CardHeader>
					<CardTitle>Relatório de Contactos ({contactos.length})</CardTitle>
				</CardHeader>
				<CardContent class="space-y-4">
					<div class="flex flex-wrap gap-4">
						<Button onclick={exportContactosToExcel}>Exportar para Excel</Button>
						<Button variant="outline" onclick={exportContactosToPDF}>Exportar para PDF</Button>
					</div>
					<div class="rounded-md border">
						<div class="border-b p-4 font-medium">Lista de Contactos</div>
						<div class="p-4">
							{#if contactos.length > 0}
								<div class="overflow-x-auto">
									<table class="w-full">
										<thead>
											<tr class="border-b">
												<th class="px-4 py-2 text-left">ID</th>
												<th class="px-4 py-2 text-left">Nome</th>
												<th class="px-4 py-2 text-left">Telefone</th>
												<th class="px-4 py-2 text-left">Data Registo</th>
												<th class="px-4 py-2 text-left">Status</th>
												<th class="px-4 py-2 text-left">Caso</th>
												<th class="px-4 py-2 text-left">Bairro</th>
											</tr>
										</thead>
										<tbody>
											{#each contactos as contacto}
												<tr class="border-b hover:bg-muted">
													<td class="px-4 py-2">{contacto.id}</td>
													<td class="px-4 py-2">{contacto.nome}</td>
													<td class="px-4 py-2">{contacto.telefone || '-'}</td>
													<td class="px-4 py-2">
														{new Date(contacto.dataRegisto).toLocaleDateString()}
													</td>
													<td class="px-4 py-2">
														<span
															class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize
                                                            {contacto.status === 'monitoramento'
																? 'bg-blue-100 text-blue-800'
																: contacto.status === 'confirmado'
																	? 'bg-red-100 text-red-800'
																	: 'bg-gray-100 text-gray-800'}"
														>
															{contacto.status}
														</span>
													</td>
													<td class="px-4 py-2">{contacto.caso.nome}</td>
													<td class="px-4 py-2">{contacto.caso.bairro.nome}</td>
												</tr>
											{/each}
										</tbody>
									</table>
								</div>
							{:else}
								<p class="py-4 text-center text-muted-foreground">Nenhum contacto encontrado.</p>
							{/if}
						</div>
					</div>
				</CardContent>
			</Card>
		</TabsContent>
	</Tabs>
</div>

<style>
	table {
		border-collapse: collapse;
		width: 100%;
	}

	th,
	td {
		text-align: left;
		padding: 8px;
	}
	tr:nth-child(even) {
		background-color: #f8f9fa;
	}

	tr:hover {
		background-color: #e9ecef;
	}
</style>
