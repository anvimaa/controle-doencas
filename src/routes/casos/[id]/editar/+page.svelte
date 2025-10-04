<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { Select, SelectContent, SelectItem, SelectTrigger } from '$lib/components/ui/select';
	import { Textarea } from '$lib/components/ui/textarea';
	import { Status } from '@prisma/client';

	const { data } = $props();
	const caso = data.caso;
	const bairros = data.bairros;

	let errorMessage = $state('');

	function handleCancel() {
		goto('/casos');
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold">Editar Caso</h1>
	</div>

	<Card>
		<CardHeader>
			<CardTitle>Informações do Caso</CardTitle>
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
							goto('/casos');
						} else if (result.type === 'failure') {
							errorMessage = (result.data?.error as string) || 'Erro ao atualizar caso';
						}
					};
				}}
			>
				<div class="space-y-4">
					<div class="space-y-2">
						<Label for="nome">Nome do Paciente *</Label>
						<Input
							id="nome"
							name="nome"
							value={caso?.nome || ''}
							placeholder="Digite o nome do paciente"
							required
						/>
					</div>

					<div class="space-y-2">
						<Label for="telefone">Telefone</Label>
						<Input
							id="telefone"
							name="telefone"
							type="tel"
							value={caso?.telefone || ''}
							placeholder="Digite o telefone do paciente"
						/>
					</div>

					<div class="space-y-2">
						<Label for="bairro">Bairro *</Label>
						<Select name="bairro" value={caso?.bairroId.toString() || ''} required type="single">
							<SelectTrigger>Selecione um bairro</SelectTrigger>
							<SelectContent>
								{#each bairros as bairro}
									<SelectItem value={bairro.id.toString()}>{bairro.nome}</SelectItem>
								{/each}
							</SelectContent>
						</Select>
					</div>

					<div class="space-y-2">
						<Label for="status">Status</Label>
						<Select name="status" value={caso?.status || ''} type="single">
							<SelectTrigger>Selecione o status</SelectTrigger>
							<SelectContent>
								<SelectItem value={Status.ativo}>Ativo</SelectItem>
								<SelectItem value={Status.curado}>Curado</SelectItem>
								<SelectItem value={Status.obito}>Óbito</SelectItem>
							</SelectContent>
						</Select>
					</div>

					<div class="space-y-2">
						<Label for="observacoes">Observações</Label>
						<Textarea
							id="observacoes"
							name="observacoes"
							value={caso?.observacoes || ''}
							placeholder="Digite observações sobre o caso"
						/>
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
