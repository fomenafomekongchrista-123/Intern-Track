<script>
	import Sidebar from '$lib/components/dashboard/Sidebar.svelte';
	import DashboardMain from '$lib/components/dashboard/DashboardMain.svelte';
	import '../../../styles/+page.css';

	let { data } = $props();
</script>

<div class="layout">
	<Sidebar role={data.user?.role} />

	<div class="content">
		<DashboardMain {data} />
	</div>
</div>