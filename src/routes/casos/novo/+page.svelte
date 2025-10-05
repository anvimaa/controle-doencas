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
	import { Genero, Status } from '@prisma/client';
	import SelectInput from '$lib/components/form/select-input.svelte';
	import { generosMap, statusMap } from '$lib/constants';

	const { data } = $props();
	const bairros = data.bairros;

	let errorMessage = $state('');
	let successMessage = $state('');

	let bairrosMap = $derived(
		bairros.map((b) => ({
			value: b.id.toString(),
			label: b.nome
		}))
	);

	function handleCancel() {
		goto('/casos');
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold">Registrar Novo Caso</h1>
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

			{#if successMessage}
				<div class="rounded border border-green-400 bg-green-100 px-4 py-3 text-green-700">
					{successMessage}
				</div>
			{/if}

			<form
				method="POST"
				use:enhance={() => {
					return async ({ result, formData, update }) => {
						if (result.type === 'success') {
							successMessage = 'Caso registrado com sucesso';
							await update({ reset: true });
						} else if (result.type === 'failure') {
							errorMessage = (result.data?.error as string) || 'Erro ao registrar caso';
						}
					};
				}}
			>
				<div class="space-y-4">
					<div class="space-y-2">
						<Label for="nome">Nome do Paciente *</Label>
						<Input id="nome" name="nome" placeholder="Digite o nome do paciente" required />
					</div>

					<div class="space-y-2">
						<SelectInput name="bairro" placeholder="Bairro *" data={bairrosMap} />
					</div>

					<div class="space-y-2">
						<SelectInput
							name="status"
							value={Status.ativo}
							placeholder="Estado *"
							data={statusMap}
						/>
					</div>

					<div class="space-y-2">
						<SelectInput name="genero" placeholder="Genero *" data={generosMap} />
					</div>

					<div class="space-y-2">
						<Label for="telefone">Telefone</Label>
						<Input
							id="telefone"
							name="telefone"
							type="tel"
							placeholder="Digite o telefone do paciente"
						/>
					</div>

					<div class="space-y-2">
						<Label for="observacoes">Observações</Label>
						<Textarea
							id="observacoes"
							name="observacoes"
							placeholder="Digite observações sobre o caso"
						/>
					</div>

					<div class="flex justify-end space-x-2 pt-4">
						<Button variant="outline" type="button" onclick={handleCancel}>Cancelar</Button>
						<Button type="submit">Registrar Caso</Button>
					</div>
				</div>
			</form>
		</CardContent>
	</Card>
</div>
