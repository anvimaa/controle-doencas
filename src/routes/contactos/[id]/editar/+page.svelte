<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { Select, SelectContent, SelectItem, SelectTrigger } from '$lib/components/ui/select';
	import { StatusContacto } from '@prisma/client';

	const { data } = $props();
	const contacto = data.contacto;
	const casos = data.casos;

	let errorMessage = $state('');

	function handleCancel() {
		goto('/contactos');
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold">Editar Contacto</h1>
	</div>

	<Card>
		<CardHeader>
			<CardTitle>Informações do Contacto</CardTitle>
		</CardHeader>
		<CardContent>
			{#if errorMessage}
				<div class="mb-4 rounded border border-red-400 bg-red-100 px-4 py-3 text-red-700">
					{errorMessage}
				</div>
			{/if}

			<form
				method="POST"
				use:enhance={() => {
					return async ({ result }) => {
						if (result.type === 'success') {
							goto('/contactos');
						} else if (result.type === 'failure') {
							errorMessage = (result.data?.error as string) || 'Erro ao atualizar contacto';
						}
					};
				}}
			>
				<div class="space-y-4">
					<div class="space-y-2">
						<Label for="nome">Nome do Contacto *</Label>
						<Input
							id="nome"
							name="nome"
							value={contacto?.nome || ''}
							placeholder="Digite o nome do contacto"
							required
						/>
					</div>

					<div class="space-y-2">
						<Label for="telefone">Telefone</Label>
						<Input
							id="telefone"
							name="telefone"
							type="tel"
							value={contacto?.telefone || ''}
							placeholder="Digite o telefone do contacto"
						/>
					</div>

					<div class="space-y-2">
						<Label for="caso">Caso Associado *</Label>
						<Select name="caso" value={contacto?.casoId.toString() || ''} required type="single">
							<SelectTrigger>Selecione um caso</SelectTrigger>
							<SelectContent>
								{#each casos as caso}
									<SelectItem value={caso.id.toString()}>
										{caso.nome} - {caso.bairro?.nome || 'Bairro não especificado'}
									</SelectItem>
								{/each}
							</SelectContent>
						</Select>
					</div>

					<div class="space-y-2">
						<Label for="status">Status</Label>
						<Select name="status" value={contacto?.status || ''} type="single">
							<SelectTrigger>Selecione um status</SelectTrigger>
							<SelectContent>
								<SelectItem value={StatusContacto.monitoramento}>Monitoramento</SelectItem>
								<SelectItem value={StatusContacto.confirmado}>Confirmado</SelectItem>
								<SelectItem value={StatusContacto.descartado}>Descartado</SelectItem>
							</SelectContent>
						</Select>
					</div>

					<div class="flex justify-end space-x-2 pt-4">
						<Button variant="outline" type="button" onclick={handleCancel}>Cancelar</Button>
						<Button type="submit">Salvar Alterações</Button>
					</div>
				</div>
			</form>
		</CardContent>
	</Card>
</div>
