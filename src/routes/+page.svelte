<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	onMount(() => {
		goto('/relatorio');
	});
</script>

<div class="flex h-screen items-center justify-center">
	<p>Redirecionando para o relatório...</p>
</div>
