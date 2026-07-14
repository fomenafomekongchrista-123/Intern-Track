<script>
  import {
    Send,
    MoreHorizontal,
    CalendarDays,
    CheckCircle2,
    Star,
    Lightbulb
  } from 'lucide-svelte';
  let showTaskForm =$state(false);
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

  function priorityClass(priority) {
    return {
      HIGH: 'pri-high',
      NORMAL: 'pri-normal',
      LOW: 'pri-low'
    }[priority] ?? '';
  }

  function initials(name) {
    return name
      ?.split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) ?? '?';
  }
</script>

<div class="page">
  <!-- Header -->
  <div class="card profile-header">
    <div class="avatar-lg">{initials(intern.fullname)}</div>
    <div class="profile-info">
      <h1>{intern.fullname}</h1>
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
      <button class="btn-more">
       <MoreHorizontal size={20} />
      </button>
    </div>
  </div>

  <div class="main-grid">
    <!-- Theme card -->
    <div class="card theme-card">
      <div class="theme-icon">
  <Lightbulb size={22} />
</div>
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
        <button class="btn-new" onclick={() => showTaskForm = true}>
    + New Task
</button>
      </div>
      <div class="kanban">
        <div class="kanban-col">
          <div class="col-head">TO DO <span class="col-count">{todo.length}</span></div>
          {#each todo as task}
            <div class="task-card">
              <span class="pri {priorityClass(task.priority)}">{task.priority}</span>
              <p class="task-title">{task.title}</p>
              {#if task.due_date}<div class="task-date">
  <CalendarDays size={15} />
  <span>{task.due_date}</span>
</div>{/if}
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
              {#if task.due_date}<div class="task-date green">
  <CheckCircle2 size={15} />
  <span>{task.due_date}</span>
</div>{/if}
            </div>
          {:else}<p class="no-tasks">No tasks</p>{/each}
        </div>
      </div>
    </div>
  </div>
{#if showTaskForm}
<div class="task-overlay">

    <div class="task-container">

        <div class="task-header">
            <h2>Add New Task</h2>

            <button 
                class="cancel-btn"
                type="button"
                onclick={() => showTaskForm = false}
            >
                Cancel
            </button>
        </div>


        <form method="POST" action="?/addTask" class="task-form">

            <label>Task Title</label>
            <input 
                name="title"
                placeholder="Enter task title"
                required
            />


            <label>Description</label>
            <textarea
                name="description"
                placeholder="Enter task description">
            </textarea>


            <label>Priority</label>
            <select name="priority">
                <option value="HIGH">High</option>
                <option value="NORMAL">Normal</option>
                <option value="LOW">Low</option>
            </select>


            <button class="submit-btn" type="submit">
                Add Task
            </button>

        </form>

    </div>

</div>
{/if}
  <!-- Bottom stats -->
  <div class="bottom-grid">
    <div class="card dark-card">
      <div class="vel-label">WEEKLY VELOCITY</div>
      <div class="vel-value">8.4 <span class="vel-unit">tasks/week</span></div>
      <div class="vel-delta">↗ +12% from last week</div>
    </div>
    <div class="card">
      <h3>Mentor Sentiment</h3>
      <div class="stars">
  <Star size={18} fill="currentColor" />
  <Star size={18} fill="currentColor" />
  <Star size={18} fill="currentColor" />
  <Star size={18} fill="currentColor" />
  <Star size={18} fill="currentColor" />
</div>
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
.page{
    max-width:1200px;
    margin:0 auto;
    padding:24px;
}

.card{
    background:#fff;
    border-radius:14px;
    padding:1.5rem;
    border:1px solid #e5e7eb;
    margin-bottom:1rem;
}

/* ================= HEADER ================= */

.profile-header{
    display:flex;
    gap:1.5rem;
    align-items:flex-start;
}

.avatar-lg{
    width:100px;
    height:100px;
    border-radius:14px;
    background:#374151;
    color:#fff;
    display:flex;
    align-items:center;
    justify-content:center;
    font-size:1.5rem;
    font-weight:800;
    flex-shrink:0;
}

.profile-info{
    flex:1;
}

.profile-info h1{
    font-size:1.8rem;
    font-weight:800;
    color:#111827;
}

.role-tag{
    color:#1e3a8a;
    font-weight:600;
    margin-bottom:1rem;
}

.meta-grid{
    display:grid;
    grid-template-columns:repeat(4,1fr);
    gap:1rem;
}

.ml{
    font-size:.68rem;
    font-weight:700;
    color:#9ca3af;
    letter-spacing:.08em;
}

.mv{
    font-size:.9rem;
    font-weight:600;
    color:#111827;
    margin-top:.2rem;
}

.mlink{
    color:#1e3a8a;
    text-decoration:none;
    font-weight:600;
}

.header-actions{
    display:flex;
    gap:.75rem;
}

/* ================= BUTTONS ================= */

.btn-msg,
.btn-more,
.btn-new{
    display:flex;
    align-items:center;
    justify-content:center;
    gap:.5rem;
    cursor:pointer;
    transition:.2s;
}

.btn-msg{
    background:#1e3a8a;
    color:white;
    border:none;
    padding:.7rem 1.25rem;
    border-radius:10px;
}

.btn-msg:hover{
    background:#1d4ed8;
}

.btn-more{
    width:44px;
    height:44px;
    background:#f3f4f6;
    border:none;
    border-radius:10px;
}

.btn-more:hover{
    background:#e5e7eb;
}

.btn-new{
    background:#1e3a8a;
    color:white;
    border:none;
    padding:.6rem 1rem;
    border-radius:8px;
}

/* ================= MAIN ================= */

.main-grid{
    display:grid;
    grid-template-columns:320px 1fr;
    gap:1rem;
}

/* ================= THEME ================= */

.theme-icon{
    width:48px;
    height:48px;
    border-radius:12px;
    background:#e0f2fe;
    color:#0284c7;
    display:flex;
    align-items:center;
    justify-content:center;
    margin-bottom:1rem;
}

.theme-label{
    font-size:.75rem;
    font-weight:700;
    color:#9ca3af;
}

.theme-title{
    font-size:1.15rem;
    font-weight:800;
    color:#1e3a8a;
    margin:.4rem 0 .75rem;
}

.theme-desc{
    font-size:.85rem;
    color:#6b7280;
    line-height:1.6;
    margin-bottom:1rem;
}

.tech-label{
    font-size:.68rem;
    font-weight:700;
    color:#9ca3af;
    letter-spacing:.08em;
    margin-bottom:.5rem;
}

.tech-tags{
    display:flex;
    flex-wrap:wrap;
    gap:.5rem;
}

.tag{
    background:#f3f4f6;
    color:#374151;
    padding:.35rem .75rem;
    border-radius:6px;
    font-size:.82rem;
    font-weight:600;
}

/* ================= TASKS ================= */

.tasks-header{
    display:flex;
    justify-content:space-between;
    align-items:center;
    margin-bottom:1rem;
}

.section-title{
    font-size:1.1rem;
    font-weight:700;
}

.kanban{
    display:grid;
    grid-template-columns:repeat(3,1fr);
    gap:1rem;
}

.kanban-col{
    background:#f9fafb;
    border-radius:10px;
    padding:.75rem;
}
.task-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.45);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
}


.task-container {
    width: 450px;
    background: white;
    border-radius: 16px;
    padding: 25px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}


.task-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}


.task-header h2 {
    font-size: 1.3rem;
    font-weight: 700;
    color: #111827;
}


.task-form {
    display: flex;
    flex-direction: column;
    gap: 12px;
}


.task-form label {
    font-size: 0.85rem;
    font-weight: 600;
    color: #374151;
}


.task-form input,
.task-form textarea,
.task-form select {
    width: 100%;
    padding: 12px;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    font-size: 0.9rem;
    outline: none;
}


.task-form textarea {
    min-height: 100px;
    resize: vertical;
}


.task-form input:focus,
.task-form textarea:focus,
.task-form select:focus {
    border-color: #1e3a8a;
}


.submit-btn {
    margin-top: 10px;
    background: #1e3a8a;
    color: white;
    border: none;
    padding: 12px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
}


.submit-btn:hover {
    background: #1d4ed8;
}


.cancel-btn {
    background: #f3f4f6;
    color: #374151;
    border: none;
    padding: 8px 14px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
}


.cancel-btn:hover {
    background: #e5e7eb;
}

.col-head{
    display:flex;
    justify-content:space-between;
    align-items:center;
    margin-bottom:.8rem;
    font-size:.72rem;
    font-weight:700;
    color:#9ca3af;
}

.col-count{
    width:22px;
    height:22px;
    display:flex;
    justify-content:center;
    align-items:center;
    border-radius:50%;
    background:#e5e7eb;
    font-size:.72rem;
}

.blue{
    background:#1e3a8a;
    color:white;
}

.green{
    background:#059669;
    color:white;
}

.task-card{
    background:white;
    border:1px solid #e5e7eb;
    border-radius:8px;
    padding:.85rem;
    margin-bottom:.8rem;
}

.active-task{
    border-left:4px solid #1e3a8a;
}

.pri{
    display:inline-block;
    padding:.2rem .6rem;
    border-radius:20px;
    font-size:.68rem;
    font-weight:700;
    margin-bottom:.5rem;
}

.pri-high{
    background:#fee2e2;
    color:#dc2626;
}

.pri-normal{
    background:#d1fae5;
    color:#065f46;
}

.pri-low{
    background:#fef9c3;
    color:#92400e;
}

.task-title{
    font-weight:600;
    margin-bottom:.4rem;
}

.task-desc{
    color:#6b7280;
    font-size:.82rem;
}

/* Lucide Calendar & Check */

.task-date{
    display:flex;
    align-items:center;
    gap:6px;
    margin-top:.5rem;
    color:#6b7280;
    font-size:.78rem;
}

.task-date.green{
    color:#059669;
}

.done-badge{
    display:inline-block;
    background:#d1fae5;
    color:#065f46;
    padding:.2rem .6rem;
    border-radius:999px;
    font-size:.68rem;
    font-weight:700;
    margin-bottom:.5rem;
}

.done-title{
    text-decoration:line-through;
    color:#9ca3af;
}

.prog-bar{
    height:6px;
    background:#e5e7eb;
    border-radius:999px;
    margin-top:.7rem;
}

.prog-fill{
    height:100%;
    background:#1e3a8a;
    border-radius:999px;
}

.no-tasks{
    text-align:center;
    color:#9ca3af;
    padding:1rem;
}

/* ================= BOTTOM ================= */

.bottom-grid{
    display:grid;
    grid-template-columns:280px 1fr;
    gap:1rem;
}

.dark-card{
    background:#1e3a8a;
    color:white;
}

.vel-label{
    font-size:.72rem;
    opacity:.7;
}

.vel-value{
    font-size:2.5rem;
    font-weight:800;
}

.vel-unit{
    font-size:1rem;
}

.vel-delta{
    color:#34d399;
}

/* Lucide Stars */

.stars{
    display:flex;
    gap:6px;
    color:#f59e0b;
    margin:.6rem 0;
}

.quote{
    color:#6b7280;
    font-style:italic;
    margin-bottom:1rem;
}

.sent-stats{
    display:flex;
    gap:2rem;
}

.sv{
    font-size:1.5rem;
    font-weight:800;
}

.sl{
    font-size:.68rem;
    color:#9ca3af;
    letter-spacing:.08em;
}
</style>