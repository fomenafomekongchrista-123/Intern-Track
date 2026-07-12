<script>

  let { data } = $props();

  let intern = data?.intern;
  let tasks = data?.tasks ?? [];

  let todo = $derived(tasks.filter(t => t.status === 'TODO'));
  let inProgress = $derived(tasks.filter(t => t.status === 'IN_PROGRESS'));
  let done = $derived(tasks.filter(t => t.status === 'DONE'));

  let techStack = $derived(
    intern?.tech_stack
      ? intern.tech_stack.split(',').map(t => t.trim())
      : []
  );

  function priorityClass(p) {
    return { HIGH:'pri-high', NORMAL:'pri-normal', LOW:'pri-low' }[p] ?? '';
  }

  function initials(name) {
    return name?.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2) ?? '?';
  }
</script>
  function priorityClass(p) {
    return { HIGH:'pri-high', NORMAL:'pri-normal', LOW:'pri-low' }[p] ?? '';
  }
  function initials(name) {
    return name?.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2) ?? '?';
  }
</script>

<div class="page">
  <!-- Header -->
  <div class="card profile-header">
    <div class="avatar-lg">{initials(intern.name)}</div>
    <div class="profile-info">
      <h1>{intern.name}</h1>
      <p class="role-tag">{intern.theme ?? 'Intern'}</p>
      <div class="meta-grid">
        <div><div class="ml">SCHOOL</div><div class="mv">{intern.school}</div></div>
        <div><div class="ml">LEVEL</div><div class="mv">{intern.level ?? '—'}</div></div>
        <div><div class="ml">GITHUB</div>
          {#if intern.github}
            <a href="https://{intern.github}" class="mlink">{intern.github}</a>
          {:else}
            <div class="mv">—</div>
          {/if}
        </div>
        <div><div class="ml">PERIOD</div><div class="mv">{intern.start_date} - {intern.end_date}</div></div>
      </div>
    </div>
    <div class="header-actions">
      <button class="btn-msg">✉ Message</button>
      <button class="btn-more">···</button>
    </div>
  </div>

  <div class="main-grid">
    <!-- Theme card -->
    <div class="card theme-card">
      <div class="theme-icon">Å</div>
      <div class="theme-label">Internship Theme</div>
      <h2 class="theme-title">{intern.theme ?? 'Project Theme'}</h2>
      <p class="theme-desc">{intern.theme_desc ?? 'No description yet.'}</p>
      {#if techStack.length}
        <div class="tech-label">TECHNICAL STACK</div>
        <div class="tech-tags">
          {#each techStack as t}<span class="tag">{t}</span>{/each}
        </div>
      {/if}
    </div>

    <!-- Kanban -->
    <div class="card">
      <div class="tasks-header">
        <h2 class="section-title">Tasks & Progress</h2>
        <button class="btn-new">+ New Task</button>
      </div>
      <div class="kanban">
        <div class="kanban-col">
          <div class="col-head">TO DO <span class="col-count">{todo.length}</span></div>
          {#each todo as task}
            <div class="task-card">
              <span class="pri {priorityClass(task.priority)}">{task.priority}</span>
              <p class="task-title">{task.title}</p>
              {#if task.due_date}<div class="task-date">📅 {task.due_date}</div>{/if}
            </div>
          {:else}<p class="no-tasks">No tasks</p>{/each}
        </div>
        <div class="kanban-col">
          <div class="col-head">IN PROGRESS <span class="col-count blue">{inProgress.length}</span></div>
          {#each inProgress as task}
            <div class="task-card active-task">
              <span class="pri {priorityClass(task.priority)}">{task.priority}</span>
              <p class="task-title">{task.title}</p>
              {#if task.description}<p class="task-desc">{task.description}</p>{/if}
              <div class="prog-bar"><div class="prog-fill" style="width:60%"></div></div>
            </div>
          {:else}<p class="no-tasks">No tasks</p>{/each}
        </div>
        <div class="kanban-col">
          <div class="col-head">DONE <span class="col-count green">{done.length}</span></div>
          {#each done as task}
            <div class="task-card">
              <span class="done-badge">DONE</span>
              <p class="task-title done-title">{task.title}</p>
              {#if task.due_date}<div class="task-date green">✅ {task.due_date}</div>{/if}
            </div>
          {:else}<p class="no-tasks">No tasks</p>{/each}
        </div>
      </div>
    </div>
  </div>

  <!-- Bottom stats -->
  <div class="bottom-grid">
    <div class="card dark-card">
      <div class="vel-label">WEEKLY VELOCITY</div>
      <div class="vel-value">8.4 <span class="vel-unit">tasks/week</span></div>
      <div class="vel-delta">↗ +12% from last week</div>
    </div>
    <div class="card">
      <h3>Mentor Sentiment</h3>
      <div class="stars">★★★★★</div>
      <p class="quote">"Great initiative, needs more testing coverage."</p>
      <div class="sent-stats">
        <div><div class="sv">14</div><div class="sl">PRS MERGED</div></div>
        <div><div class="sv">0</div><div class="sl">BLOCKERS</div></div>
        <div><div class="sv">92%</div><div class="sl">ATTENDANCE</div></div>
      </div>
    </div>
  </div>
</div>

<style>
  .page { max-width: 1200px; }
  .card { background: white; border-radius: 14px; padding: 1.5rem; border: 1px solid #e5e7eb; margin-bottom: 1rem; }

  .profile-header { display: flex; gap: 1.5rem; align-items: flex-start; }
  .avatar-lg { width: 100px; height: 100px; border-radius: 14px; background: #374151; color: white; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 800; flex-shrink: 0; }
  .profile-info { flex: 1; }
  .profile-info h1 { font-size: 1.8rem; font-weight: 800; color: #111827; }
  .role-tag { color: #1e3a8a; font-weight: 600; margin-bottom: 1rem; }
  .meta-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 1rem; }
  .ml { font-size: 0.68rem; font-weight: 700; color: #9ca3af; letter-spacing: 0.08em; }
  .mv { font-size: 0.9rem; font-weight: 600; color: #111827; margin-top: 0.2rem; }
  .mlink { font-size: 0.9rem; color: #1e3a8a; font-weight: 600; }
  .header-actions { display: flex; gap: 0.5rem; flex-shrink: 0; }
  .btn-msg  { background: #1e3a8a; color: white; border: none; padding: 0.6rem 1.25rem; border-radius: 8px; font-weight: 600; cursor: pointer; }
  .btn-more { background: #f3f4f6; color: #374151; border: none; padding: 0.6rem 1rem; border-radius: 8px; cursor: pointer; }

  .main-grid { display: grid; grid-template-columns: 320px 1fr; gap: 1rem; }

  .theme-icon { width: 40px; height: 40px; background: #e0f2fe; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; color: #0284c7; margin-bottom: 0.5rem; }
  .theme-label { font-size: 0.75rem; font-weight: 700; color: #9ca3af; }
  .theme-title { font-size: 1.1rem; font-weight: 800; color: #1e3a8a; margin: 0.4rem 0 0.75rem; }
  .theme-desc  { font-size: 0.85rem; color: #6b7280; line-height: 1.6; margin-bottom: 1rem; }
  .tech-label  { font-size: 0.68rem; font-weight: 700; color: #9ca3af; letter-spacing: 0.08em; margin-bottom: 0.5rem; }
  .tech-tags   { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .tag { background: #f3f4f6; color: #374151; padding: 0.3rem 0.75rem; border-radius: 6px; font-size: 0.82rem; font-weight: 600; }

  .tasks-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
  .section-title { font-size: 1.1rem; font-weight: 700; color: #111827; }
  .btn-new { background: #1e3a8a; color: white; border: none; padding: 0.5rem 1rem; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 0.85rem; }

  .kanban { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; }
  .kanban-col { background: #f9fafb; border-radius: 10px; padding: 0.75rem; }
  .col-head { font-size: 0.72rem; font-weight: 700; color: #9ca3af; letter-spacing: 0.08em; display: flex; justify-content: space-between; margin-bottom: 0.75rem; }
  .col-count { width: 20px; height: 20px; border-radius: 50%; background: #e5e7eb; color: #374151; display: inline-flex; align-items: center; justify-content: center; font-size: 0.72rem; }
  .col-count.blue  { background: #1e3a8a; color: white; }
  .col-count.green { background: #059669; color: white; }
  .task-card { background: white; border-radius: 8px; padding: 0.85rem; margin-bottom: 0.75rem; border: 1px solid #e5e7eb; }
  .active-task { border-left: 3px solid #1e3a8a; }
  .pri { display: inline-block; padding: 0.2rem 0.6rem; border-radius: 99px; font-size: 0.68rem; font-weight: 700; margin-bottom: 0.5rem; }
  .pri-high   { background: #fee2e2; color: #dc2626; }
  .pri-normal { background: #d1fae5; color: #065f46; }
  .pri-low    { background: #fef9c3; color: #92400e; }
  .task-title { font-weight: 600; font-size: 0.88rem; margin-bottom: 0.4rem; }
  .task-desc  { font-size: 0.78rem; color: #6b7280; margin-bottom: 0.5rem; }
  .task-date  { font-size: 0.75rem; color: #9ca3af; }
  .task-date.green { color: #059669; }
  .done-badge { display: inline-block; background: #d1fae5; color: #065f46; padding: 0.2rem 0.6rem; border-radius: 99px; font-size: 0.68rem; font-weight: 700; margin-bottom: 0.5rem; }
  .done-title { text-decoration: line-through; color: #9ca3af; }
  .prog-bar { height: 5px; background: #e5e7eb; border-radius: 99px; margin: 0.5rem 0; }
  .prog-fill { height: 100%; background: #1e3a8a; border-radius: 99px; }
  .no-tasks { font-size: 0.8rem; color: #9ca3af; text-align: center; padding: 0.5rem; }

  .bottom-grid { display: grid; grid-template-columns: 280px 1fr; gap: 1rem; }
  .dark-card { background: #1e3a8a; color: white; }
  .vel-label { font-size: 0.72rem; font-weight: 700; opacity: 0.7; letter-spacing: 0.08em; }
  .vel-value { font-size: 2.5rem; font-weight: 800; margin: 0.5rem 0 0.25rem; }
  .vel-unit  { font-size: 1rem; font-weight: 400; opacity: 0.7; }
  .vel-delta { font-size: 0.85rem; color: #10b981; }
  .stars { color: #f59e0b; font-size: 1.2rem; margin: 0.4rem 0; }
  .quote { font-size: 0.82rem; color: #6b7280; font-style: italic; margin-bottom: 1rem; }
  .sent-stats { display: flex; gap: 2rem; }
  .sv { font-size: 1.5rem; font-weight: 800; color: #111827; }
  .sl { font-size: 0.68rem; font-weight: 700; color: #9ca3af; letter-spacing: 0.08em; }
</style>
