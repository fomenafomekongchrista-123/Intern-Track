<script>

  import DashboardMain1 from '$lib/components/dashboard/DashboardMain1.svelte';
  import '../../../styles/+page1.css';

  let { data } = $props();
</script>
<div class="dashboard-layout">

  

  <main class="dashboard-content">
    <DashboardMain1 {data}/>
  </main>

</div>