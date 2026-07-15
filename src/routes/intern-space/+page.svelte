
<script>
  import {
    Bell,
    User,
    Calendar,
    Building2,
    FileText,
    Upload,
    CheckCircle2
  } from 'lucide-svelte';

  let { data } = $props();

	let intern = $derived(data?.intern ?? {});
	let tasks = $derived(data?.tasks ?? []);
	let user = $derived(data?.user ?? {});

  let activeTab = $state('all');
  let selectedFile = $state(null);
  let uploading = $state(false);

  const completed = $derived(
    tasks.filter((t) => t.status === 'DONE')
  );

  const displayed = $derived(
    activeTab === 'completed'
      ? completed
      : tasks
  );

  const today = new Date().toISOString().split('T')[0];

  function weeksBetween(a, b) {
    if (!a || !b) return 0;

    return Math.max(
      1,
      Math.ceil(
        (new Date(b) - new Date(a)) /
          (1000 * 60 * 60 * 24 * 7)
      )
    );
  }

  const totalWeeks = $derived(
    weeksBetween(intern.start_date, intern.end_date)
  );

  const curWeek = $derived(
    weeksBetween(intern.start_date, today)
  );

  function statusClass(status) {
    switch (status) {
      case 'DONE':
        return 'tag-done';

      case 'IN_PROGRESS':
        return 'tag-inprogress';

      default:
        return 'tag-todo';
    }
  }

  function statusLabel(status) {
    switch (status) {
      case 'DONE':
        return 'COMPLETED';

      case 'IN_PROGRESS':
        return 'IN PROGRESS';

      default:
        return 'TODO';
    }
  }

  function initials(name = '') {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
  function chooseFile(event) {
	selectedFile = event.target.files[0];
}

async function submitReport() {

	if (!selectedFile) {
		alert("Please select a report first.");
		return;
	}

	const formData = new FormData();

	formData.append(
		"report",
		selectedFile
	);

	uploading = true;


	try {

		const res = await fetch(
			"/api/reports/upload",
			{
				method: "POST",
				body: formData
			}
		);


		const result = await res.json();


		if (!res.ok) {

			alert(
				result.error ?? "Upload failed"
			);

			return;

		}


		alert(
			"Report uploaded successfully!"
		);


		selectedFile = null;


	}
	catch(error) {

		console.error(
			error
		);

		alert(
			"Upload failed."
		);

	}

	finally {

		// Always return button to normal state
		uploading = false;

	}

}
</script>

<div class="intern-space">

  <header>
    <div class="brand">
      InternTrack
    </div>

    <div class="right">
      <Bell size={20} />

      <div>
        <div class="uname">
          {user?.name ?? 'User'}
        </div>

        <div class="urole">
          Intern
        </div>
      </div>

      <div class="avatar">
        {initials(user?.name)}
      </div>
    </div>
  </header>

  <main>

    <div class="welcome-row">
      <div>
        <h1>
          Welcome back,
          {user?.name?.split(' ')[0] ?? 'Intern'}
        </h1>

        <p>
          You are currently in Week
          {curWeek}
          of your
          {totalWeeks}
          week internship program.
        </p>
      </div>

      <div class="op">
        <div class="op-label">
          OVERALL PROGRESS
        </div>

        <div class="op-value">
          {intern?.progress ?? 0}%
        </div>
      </div>
    </div>

    <div class="big-bar">
      <div
        class="big-fill"
        style="width:{intern?.progress ?? 0}%"
      ></div>
    </div>

    <div class="content-grid">

      <!-- LEFT COLUMN -->
      <div class="left-col">

        <div class="card">
          <h3>Internship Details</h3>

          <div class="detail-item">
            <User size={18} />
            <div>
              <div class="dlabel">MENTOR</div>
              <div class="dval">
                {intern?.mentor_name ?? 'Not Assigned'}
              </div>
            </div>
          </div>

          <div class="detail-item">
            <Calendar size={18} />
            <div>
              <div class="dlabel">TIMELINE</div>
              <div class="dval">
                {intern?.start_date ?? '-'}
                →
                {intern?.end_date ?? '-'}
              </div>
            </div>
          </div>

          <div class="detail-item">
            <Building2 size={18} />
            <div>
              <div class="dlabel">DEPARTMENT</div>
              <div class="dval">
                {intern?.department ?? '-'}
              </div>
            </div>
          </div>
        </div>

        <div class="card report-card">
          <FileText size={30} />

          <h3>Final Report</h3>

          <p>
            Submit your internship report.
          </p>

          <input
	id="reportFile"
	type="file"
	accept=".pdf,.doc,.docx"
	hidden
	onchange={chooseFile}
/>

<label
	for="reportFile"
	class="upload-zone"
>

	<Upload size={35} />

	{#if selectedFile}

		<div class="upload-text">
			{selectedFile.name}
		</div>

		<div class="upload-sub">
			Click to choose another file
		</div>

	{:else}

		<div class="upload-text">
			Click to choose report
		</div>

		<div class="upload-sub">
			PDF or DOCX (Max 25MB)
		</div>

	{/if}

</label>

<button
	class="btn-submit"
	onclick={submitReport}
	disabled={uploading}
>

	{uploading ? "Uploading..." : "Submit Report"}

</button>

      </div>
      </div>

      <!-- TASKS -->
      <div class="card tasks-card">

        <div class="tasks-top">

          <h3>Priority Tasks</h3>

          <div class="tab-group">
            <button
              class="tab"
              class:active={activeTab === 'all'}
              onclick={() => activeTab = 'all'}
            >
              All Tasks
            </button>

            <button
              class="tab"
              class:active={activeTab === 'completed'}
              onclick={() => activeTab = 'completed'}
            >
              Completed
            </button>
          </div>

        </div>

        <div class="task-list">

          {#each displayed as task (task)}

            <div class="task-row">

              <CheckCircle2
                size={20}
                color={
                  task.status === 'DONE'
                    ? 'green'
                    : '#d1d5db'
                }
              />

              <div class="task-body">

                <div class="task-top">

                  <span
                    class="tname"
                    class:tdone={task.status === 'DONE'}
                  >
                    {task.title}
                  </span>

                  <span
                    class="ttag {statusClass(task.status)}"
                  >
                    {statusLabel(task.status)}
                  </span>

                </div>

                <p class="tsub">
                  {task.description}
                </p>

              </div>

            </div>

          {:else}

            <p class="empty">
              No tasks available.
            </p>

          {/each}

        </div>

        <div class="encourage">
          <div class="enc-title">
            Great work {user?.fullname ?? ''}
          </div>

          <div class="enc-sub">
            You completed
            {completed.length}
            tasks so far.
          
        </div>

      </div>

    </div>

  </main>

  <footer>
    © 2026 InternTrack Management Portal
  </footer>

</div>

<style>
  .intern-space {
    min-height: 100vh;
    background: #f7f9ff;
    display: flex;
    flex-direction: column;
    font-family: Arial, sans-serif;
  }

  header {
    background: white;
    padding: 1rem 2rem;
    border-bottom: 1px solid #e5e7eb;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .brand {
    font-weight: 700;
    font-size: 1.2rem;
    color: #1a3daa;
  }

  .right {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #1a3daa;
    color: white;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  main {
    flex: 1;
    padding: 2rem;
  }

  .welcome-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  .op-value {
    font-size: 2rem;
    font-weight: bold;
  }

  .big-bar {
    height: 10px;
    background: #e5e7eb;
    border-radius: 10px;
    overflow: hidden;
    margin-bottom: 2rem;
  }

  .big-fill {
    height: 100%;
    background: #10b981;
  }

.content-grid {
    display: grid;
    grid-template-columns: 320px 1fr;
    gap: 2rem;
    align-items: start;
}

.left-col {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.tasks-card {
    min-height: 400px;
}
  .card {
    background: white;
    border-radius: 14px;
    padding: 1.5rem;
    border: 1px solid rgb(145, 145, 233);
  }
  .report-card{
    height: fit-content;
}
  .detail-item {
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  .upload-zone {
    margin-top: 1rem;
    border: 2px dashed #d1d5db;
    border-radius: 12px;
    padding: 2rem;
    text-align: center;
    cursor: pointer;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: .6rem;

    min-height: 170px;
    transition: .2s;
}

.upload-zone:hover {
    border-color: #1a3daa;
    background: #f8faff;
}

.upload-text {
    font-weight: 600;
    font-size: 1rem;
    word-break: break-word;
    text-align: center;
}

.upload-sub {
    color: #6b7280;
    font-size: .85rem;
}

  .btn-submit {
    width: 100%;
    background: #1a3daa;
    color: white;
    border: none;
    padding: 0.8rem;
    border-radius: 10px;
    margin-top: 1rem;
  }

  .tasks-top {
    display: flex;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  .tab-group {
    display: flex;
    gap: .5rem;
  }

  .tab {
    border: none;
    background: #eef2ff;
    padding: .5rem 1rem;
    border-radius: 8px;
  }

  .tab.active {
    background: #1a3daa;
    color: white;
  }

  .task-row {
    display: flex;
    gap: 1rem;
    padding: 1rem 0;
    border-bottom: 1px solid #eee;
  }

  .ttag {
    padding: 4px 8px;
    border-radius: 6px;
    font-size: .7rem;
    font-weight: 600;
  }

  .tag-done {
    background: #dcfce7;
    color: green;
  }

  .tag-inprogress {
    background: #dbeafe;
    color: blue;
  }

  .tag-todo {
    background: #fee2e2;
    color: red;
  }

  .encourage {
    margin-top: 1rem;
    padding: 1rem;
    background: #eef2ff;
    border-radius: 10px;
  }

  footer {
    text-align: center;
    padding: 1rem;
    background: white;
    border-top: 1px solid #e5e7eb;
  }
</style>

