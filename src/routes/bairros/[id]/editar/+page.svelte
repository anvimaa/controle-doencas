<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';

	const { data } = $props();
	const bairro = data.bairro;

	let errorMessage = $state('');

	function handleCancel() {
		goto('/bairros');
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold">Editar Bairro</h1>
	</div>

	<Card>
		<CardHeader>
			<CardTitle>Informações do Bairro</CardTitle>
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
							goto('/bairros');
						} else if (result.type === 'failure') {
							errorMessage = (result.data?.error as string) || 'Erro ao atualizar bairro';
						}
					};
				}}
			>
				<div class="space-y-4">
					<div class="space-y-2">
						<Label for="nome">Nome do Bairro *</Label>
						<Input
							id="nome"
							name="nome"
							value={bairro?.nome || ''}
							placeholder="Digite o nome do bairro"
							required
						/>
					</div>

					<div class="space-y-2">
						<Label for="populacao">População</Label>
						<Input
							id="populacao"
							name="populacao"
							type="number"
							value={bairro?.populacao?.toString() || ''}
							placeholder="Digite a população do bairro"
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
