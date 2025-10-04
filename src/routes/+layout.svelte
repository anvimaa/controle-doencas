<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { SidebarProvider, SidebarTrigger } from '$lib/components/ui/sidebar';
	import AppSidebar from '$lib/components/app-sidebar.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<SidebarProvider>
	<AppSidebar />
	<main class="min-h-screen w-full bg-gray-50 p-4 md:p-8">
		<SidebarTrigger />
		<div class="pt-4">
			{@render children?.()}
		</div>
	</main>
</SidebarProvider>
