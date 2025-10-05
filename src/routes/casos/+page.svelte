<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto, invalidateAll } from '$app/navigation';
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import {
		Table,
		TableBody,
		TableCell,
		TableHead,
		TableHeader,
		TableRow
	} from '$lib/components/ui/table';
	import { Badge } from '$lib/components/ui/badge';

	import type { Status } from '@prisma/client';

	const { data } = $props();
	const casos = data.casos;

	let errorMessage = $state('');
	let successMessage = $state('');

	function getStatusVariant(status: Status): any {
		switch (status) {
			case 'ativo':
				return 'secondary';
			case 'curado':
				return 'default';
			case 'obito':
				return 'destructive';
			default:
				return 'outline';
		}
	}

	function getStatusText(status: Status): string {
		switch (status) {
			case 'ativo':
				return 'Ativo';
			case 'curado':
				return 'Curado';
			case 'obito':
				return 'Óbito';
			default:
				return status;
		}
	}

	function handleEdit(id: number) {
		goto(`/casos/${id}/editar`);
	}

	function handleAdd() {
		goto('/casos/novo');
	}

	function handleExport() {
		//exportCasosToCSV(casos);
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold">Gerenciamento de Casos</h1>
		<div class="space-x-2">
			<Button variant="outline" onclick={handleExport}>Exportar CSV</Button>
			<Button onclick={handleAdd}>Registrar Novo Caso</Button>
		</div>
	</div>

	{#if errorMessage}
		<div class="rounded border border-red-400 bg-red-100 px-4 py-3 text-red-700">
			{errorMessage}
		</div>
	{/if}

	{#if successMessage}
		<div class="rounded border border-green-400 bg-green-100 px-4 py-3 text-green-700">
			{successMessage}
		</div>
	{/if}

	<Card>
		<CardHeader>
			<CardTitle>Lista de Casos</CardTitle>
		</CardHeader>
		<CardContent>
			{#if casos.length > 0}
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>N/ORD</TableHead>
							<TableHead>Nome</TableHead>
							<TableHead>Genero</TableHead>
							<TableHead>Bairro</TableHead>
							<TableHead>Data Notificação</TableHead>
							<TableHead>Status</TableHead>
							<TableHead class="text-right">Ações</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{#each casos as caso, i}
							{@const ord = i + 1}
							<TableRow>
								<TableCell>{ord}</TableCell>
								<TableCell>{caso.nome}</TableCell>
								<TableCell>{caso.genero}</TableCell>
								<TableCell>{caso.bairro?.nome || 'N/A'}</TableCell>
								<TableCell>{new Date(caso.dataNotificacao).toLocaleDateString()}</TableCell>
								<TableCell>
									<Badge variant={getStatusVariant(caso.status)}>
										{getStatusText(caso.status)}
									</Badge>
								</TableCell>
								<TableCell class="text-right">
									<div class="flex justify-end space-x-2">
										<Button variant="outline" size="sm" onclick={() => handleEdit(caso.id)}
											>Editar</Button
										>
										<form
											method="POST"
											action="?/delete"
											use:enhance={() => {
												return async ({ result }) => {
													if (result.type === 'success') {
														successMessage = 'Caso excluído com sucesso';
														// Recarregar a página para atualizar a lista
														await invalidateAll();
													} else if (result.type === 'failure') {
														errorMessage = (result.data?.error as string) || 'Erro ao excluir caso';
													}
												};
											}}
											onsubmit={(e) => {
												if (
													!confirm(
														'Tem certeza que deseja excluir este caso? Esta ação também excluirá todos os contactos associados.'
													)
												) {
													e.preventDefault();
												}
											}}
										>
											<input type="hidden" name="id" value={caso.id} />
											<Button variant="destructive" size="sm" type="submit">Excluir</Button>
										</form>
									</div>
								</TableCell>
							</TableRow>
						{/each}
					</TableBody>
				</Table>
			{:else}
				<div class="py-10 text-center">
					<p>Nenhum caso registrado.</p>
				</div>
			{/if}
		</CardContent>
	</Card>
</div>
