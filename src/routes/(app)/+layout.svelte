<script>
    import Sidebar from '$lib/components/dashboard/Sidebar.svelte';
    let { children } = $props();
</script>

<div class="layout">

    <Sidebar />

    <main class="content">
        {@render children()}
    </main>

</div>


<style>
    .layout {
        display: flex;
        min-height: 100vh;
    }

    .content {
        flex: 1;
      
        padding: 30px;
    }
</style>