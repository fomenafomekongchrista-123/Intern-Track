<script>
	
	import DashboardMain from '$lib/components/dashboard/DashboardMain.svelte';
	import '../../../styles/+page.css';

	let { data } = $props();
</script>

<div class="layout">
	

	<div class="content">
		<DashboardMain {data} />
	</div>
</div>