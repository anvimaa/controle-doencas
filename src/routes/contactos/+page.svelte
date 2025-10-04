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
	import { Badge } from '$lib/components/ui/badge';
	import { exportContactosToCSV } from '$lib/utils/exportUtils';
	import type { StatusContacto } from '@prisma/client';

	const { data } = $props();
	const contactos = data.contactos;

	let errorMessage = $state('');
	let successMessage = $state('');

	function getStatusVariant(status: StatusContacto): any {
		switch (status) {
			case 'monitoramento':
				return 'secondary';
			case 'confirmado':
				return 'default';
			case 'descartado':
				return 'outline';
			default:
				return 'outline';
		}
	}

	function getStatusText(status: StatusContacto): string {
		switch (status) {
			case 'monitoramento':
				return 'Monitoramento';
			case 'confirmado':
				return 'Confirmado';
			case 'descartado':
				return 'Descartado';
			default:
				return status;
		}
	}

	function handleEdit(id: number) {
		goto(`/contactos/${id}/editar`);
	}

	function handleAdd() {
		goto('/contactos/novo');
	}

	function handleExport() {
		exportContactosToCSV(contactos);
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold">Gerenciamento de Contactos</h1>
		<div class="space-x-2">
			<Button variant="outline" onclick={handleExport}>Exportar CSV</Button>
			<Button onclick={handleAdd}>Registrar Novo Contacto</Button>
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
			<CardTitle>Lista de Contactos</CardTitle>
		</CardHeader>
		<CardContent>
			{#if contactos.length > 0}
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Nome</TableHead>
							<TableHead>Caso Associado</TableHead>
							<TableHead>Bairro</TableHead>
							<TableHead>Data Registo</TableHead>
							<TableHead>Status</TableHead>
							<TableHead class="text-right">Ações</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{#each contactos as contacto}
							<TableRow>
								<TableCell>{contacto.nome}</TableCell>
								<TableCell>{contacto.caso?.nome || 'N/A'}</TableCell>
								<TableCell>{contacto.caso?.bairro?.nome || 'N/A'}</TableCell>
								<TableCell>{new Date(contacto.dataRegisto).toLocaleDateString()}</TableCell>
								<TableCell>
									<Badge variant={getStatusVariant(contacto.status)}>
										{getStatusText(contacto.status)}
									</Badge>
								</TableCell>
								<TableCell class="text-right">
									<div class="flex justify-end space-x-2">
										<Button variant="outline" size="sm" onclick={() => handleEdit(contacto.id)}
											>Editar</Button
										>
										<form
											method="POST"
											action="?/delete"
											use:enhance={() => {
												return async ({ result }) => {
													if (result.type === 'success') {
														successMessage = 'Contacto excluído com sucesso';
														// Recarregar a página para atualizar a lista
														window.location.reload();
													} else if (result.type === 'failure') {
														errorMessage =
															(result.data?.error as string) || 'Erro ao excluir contacto';
													}
												};
											}}
											onsubmit={(e) => {
												if (!confirm('Tem certeza que deseja excluir este contacto?')) {
													e.preventDefault();
												}
											}}
										>
											<input type="hidden" name="id" value={contacto.id} />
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
					<p>Nenhum contacto registrado.</p>
				</div>
			{/if}
		</CardContent>
	</Card>
</div>
