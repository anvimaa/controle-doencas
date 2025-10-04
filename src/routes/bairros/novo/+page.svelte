<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';

	let errorMessage = $state('');

	function handleCancel() {
		goto('/bairros');
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold">Novo Bairro</h1>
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
							errorMessage = (result.data?.error as string) || 'Erro ao criar bairro';
						}
					};
				}}
			>
				<div class="space-y-4">
					<div class="space-y-2">
						<Label for="nome">Nome do Bairro *</Label>
						<Input id="nome" name="nome" placeholder="Digite o nome do bairro" required />
					</div>

					<div class="space-y-2">
						<Label for="populacao">População</Label>
						<Input
							id="populacao"
							name="populacao"
							type="number"
							placeholder="Digite a população do bairro"
						/>
					</div>

					<div class="flex justify-end space-x-2 pt-4">
						<Button variant="outline" type="button" onclick={handleCancel}>Cancelar</Button>
						<Button type="submit">Criar Bairro</Button>
					</div>
				</div>
			</form>
		</CardContent>
	</Card>
</div>
