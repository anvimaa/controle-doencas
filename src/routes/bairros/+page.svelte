<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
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
	import { exportBairrosToCSV } from '$lib/utils/exportUtils';

	const { data } = $props();
	const bairros = data.bairros;

	let errorMessage = $state('');
	let successMessage = $state('');

	function handleEdit(id: number) {
		goto(`/bairros/${id}/editar`);
	}

	function handleAdd() {
		goto('/bairros/novo');
	}

	function handleExport() {
		exportBairrosToCSV(bairros);
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold">Gerenciamento de Bairros</h1>
		<div class="space-x-2">
			<Button variant="outline" onclick={handleExport}>Exportar CSV</Button>
			<Button onclick={handleAdd}>Adicionar Bairro</Button>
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
			<CardTitle>Lista de Bairros</CardTitle>
		</CardHeader>
		<CardContent>
			{#if bairros.length > 0}
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Nome</TableHead>
							<TableHead>População</TableHead>
							<TableHead class="text-right">Ações</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{#each bairros as bairro}
							<TableRow>
								<TableCell>{bairro.nome}</TableCell>
								<TableCell>{bairro.populacao ?? 'Não informada'}</TableCell>
								<TableCell class="text-right">
									<div class="flex justify-end space-x-2">
										<Button variant="outline" size="sm" onclick={() => handleEdit(bairro.id)}
											>Editar</Button
										>
										<form
											method="POST"
											action="?/delete"
											use:enhance={() => {
												return async ({ result }) => {
													if (result.type === 'success') {
														successMessage = 'Bairro excluído com sucesso';
														// Recarregar a página para atualizar a lista
														window.location.reload();
													} else if (result.type === 'failure') {
														errorMessage =
															(result.data?.error as string) || 'Erro ao excluir bairro';
													}
												};
											}}
											onsubmit={(e) => {
												if (
													!confirm(
														'Tem certeza que deseja excluir este bairro? Esta ação também excluirá todos os casos associados.'
													)
												) {
													e.preventDefault();
												}
											}}
										>
											<input type="hidden" name="id" value={bairro.id} />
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
					<p>Nenhum bairro cadastrado.</p>
				</div>
			{/if}
		</CardContent>
	</Card>
</div>
