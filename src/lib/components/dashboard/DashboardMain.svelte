<script>
  import {
    Bell,
    Users,
    CheckCircle,
    ClipboardList,
    CalendarDays,
    FileText,
    Search
  } from 'lucide-svelte';

  let { data } = $props();
  let reports =data.reports
</script>

<div class="page">
    <div class="search-box">
    <Search size={18} />
      <input placeholder="Search interns or mentors..." />
      </div>

    <div class="profile">
      <span>Alex Rivers</span>
    
  </div>


  <h1 class="title">Mentor Dashboard</h1>

  <p class="greeting">
    Good morning, {data.user?.name?.split(' ')[0] ?? 'Mentor'}.
    Here's what's happening with your interns today.
  </p>

  <!-- STATS -->
  <div class="stat-grid">

    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-label">Active Interns</div>
        <div class="icon-box">
          <Users size={20} />
        </div>
      </div>

      <div class="stat-value">
        {data.active ?? 0}
      </div>
    </div>

    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-label">Completed</div>
        <div class="icon-box success">
          <CheckCircle size={20} />
        </div>
      </div>

      <div class="stat-value">
        {data.completed ?? 0}
      </div>
    </div>

    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-label">Tasks In Progress</div>
        <div class="icon-box">
          <ClipboardList size={20} />
        </div>
      </div>

      <div class="stat-value">25</div>
    </div>

  </div>

  <!-- MAIN GRID -->
  <div class="bottom-grid">

    <!-- LEFT -->
    <div class="card">

      <div class="card-header">
        <h2 class="card-title">My Interns</h2>
        <a href="/interns" class="link">View All</a>
      </div>

      <table class="intern-table">

        <thead>
          <tr>
            <th>INTERN NAME</th>
            <th>LEVEL</th>
            <th>PROGRESS</th>
            <th>STATUS</th>
          </tr>
        </thead>

        <tbody>

          {#each (data.interns ?? []).slice(0,3) as intern (intern.id)}

            <tr>

              <td>
                <div class="name-cell">

                  <div class="sm-avatar">
                    {intern.name
                      ?.split(' ')
                      .map(n => n[0])
                      .join('')}
                  </div>

                  {intern.name}

                </div>
              </td>

              <td>{intern.level ?? '—'}</td>

              <td>

                <div class="prog-text">
                  {intern.progress ?? 0}%
                </div>

                <div class="progress-bar">

                  <div
                    class="progress-fill"
                    style={`width:${intern.progress ?? 0}%`}
                  ></div>

                </div>

              </td>

              <td>
                <span class="badge-ip">
                  In Progress
                </span>
              </td>

            </tr>

          {:else}

            <tr>
              <td colspan="4" class="empty">
                No interns assigned yet.
              </td>
            </tr>

          {/each}

        </tbody>

      </table>

      <!-- REPORTS -->
      <h3 class="section-title">
        Pending Reports
      </h3>

      <div class="reports-grid">

        {#each (data.reports ?? []).slice(0,2) as report (report.id)}

          <div class="report-card">

            <div class="report-top">

              <div>
                <div class="report-type">
                  {report.type ?? 'REPORT'}
                </div>

                <div class="report-name">
                  {report.intern_name}
                </div>
              </div>

              <FileText size={22} />
            </div>

            <div class="report-actions">

              <button class="btn-validate">
                Validate
              </button>

              <button class="btn-review">
                Review
              </button>

            </div>

          </div>

        {:else}

          <p class="empty">
            No pending reports.
          </p>

        {/each}

      </div>

    </div>

    <!-- RIGHT -->
    <div class="side-col">

      <div class="card">

        <div class="card-header">

          <h2 class="card-title">
            Upcoming Deadlines
          </h2>

          <Bell size={20} color="red" />

        </div>

        {#each (data.deadlines ?? []) as deadline (deadline.id)}

          <div class="deadline-item">

            <div
              class="deadline-date"
              class:overdue={deadline.is_overdue}
            >

              <div class="month">
                OCT
              </div>

              <div class="day">
                {deadline.due_date?.split('-')[2] ?? '--'}
              </div>

            </div>

            <div>

              <div class="deadline-title">
                {deadline.title}
              </div>

              <div
                class="deadline-sub"
                class:red={deadline.is_overdue}
              >
                {deadline.intern_name}
              </div>

            </div>

          </div>

        {:else}

          <p class="empty">
            No upcoming deadlines.
          </p>

        {/each}

        <a href="/calendar" class="link center">
          View Full Calendar
        </a>

      </div>

      <!-- PERFORMANCE -->
      <div class="card perf-dark">

        <div class="perf-label">
          Mentor Performance
        </div>

        <p class="perf-desc">
          Your response rate is 15% higher than the
          department average this month.
        </p>

        <div class="perf-value">
          98%

          <span class="perf-delta">
            +2.4% vs last month
          </span>
        </div>

      </div>

    </div>

  </div>

</div>