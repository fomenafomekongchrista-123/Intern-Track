<script>
  let { data } = $props();
</script>

<div class="calendar-page">

  <h1>Internship Calendar</h1>

  <p>
    View upcoming deadlines and internship activities.
  </p>


  {#each (data.deadlines ?? []) as deadline(deadline)}

    <div class="calendar-item">

      <h3>
        {deadline.title}
      </h3>

      <p>
        Due date: {deadline.due_date}
      </p>

      <p>
        Intern: {deadline.intern_name}
      </p>

    </div>

  {:else}

    <p>
      No deadlines available.
    </p>

  {/each}

</div>


<style>

.calendar-page {
    padding: 2rem;
}

.calendar-item {
    background: white;
    padding: 1rem;
    margin-top: 1rem;
    border-radius: 10px;
}

</style>