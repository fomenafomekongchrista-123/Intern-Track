<script>

  let { data } = $props();
  let { overview, bySchool, byStatus, byCohort, topMentors } = data;

  const maxSchool = $derived(Math.max(...bySchool.map(s => s.count), 1));
  const maxCohort = $derived(Math.max(...byCohort.map(c => c.count), 1));
  const maxMentor = $derived(Math.max(...topMentors.map(m => m.intern_count), 1));
  const totalStatus = $derived(byStatus.reduce((s, r) => s + r.count, 0) || 1);

  const STATUS_COLORS = { ACTIVE:'#059669', ONBOARDING:'#3b82f6', COMPLETED:'#8b5cf6' };
</script>

<div class="page">
 
  <div class="page-header">
    <div>
      <h1>Statistics</h1>
      <p>Platform-wide analytics and performance insights</p>
    </div>
  </div>

  <div class="overview-grid">
    {#each [
      { label:'Total Interns',  value: overview.total_interns,        color:'#1e3a8a', sub:'All time' },
      { label:'Active',         value: overview.active,               color:'#059669', sub:'Currently active' },
      { label:'Completed',      value: overview.completed,            color:'#8b5cf6', sub:'Finished program' },
      { label:'Onboarding',     value: overview.onboarding,           color:'#f59e0b', sub:'Just started' },
      { label:'Total Mentors',  value: overview.total_mentors,        color:'#0891b2', sub:'Active mentors' },
      { label:'Avg. Progress',  value:`${overview.avg_progress ?? 0}%`, color:'#dc2626', sub:'Across all interns' },
    ] as card(card)}
      <div class="stat-card" style="border-top: 3px solid {card.color}">
        <div class="stat-label">{card.label}</div>
        <div class="stat-value" style="color:{card.color}">{card.value}</div>
        <div class="stat-sub">{card.sub}</div>
      </div>
    {/each}
  </div>

  <div class="charts-grid">
    <!-- By school -->
    <div class="card">
      <h3 class="chart-title">Interns by School</h3>
      <p class="chart-sub">Top institutions represented</p>
      <div class="bar-chart">
        {#each bySchool as s(s)}
          <div class="bar-row">
            <div class="bar-label">{s.school}</div>
            <div class="bar-track"><div class="bar-fill" style="width:{(s.count/maxSchool)*100}%"></div></div>
            <div class="bar-val">{s.count}</div>
          </div>
        {:else}<p class="empty">No data yet</p>{/each}
      </div>
    </div>

    <!-- Status donut -->
    <div class="card">
      <h3 class="chart-title">Status Breakdown</h3>
      <p class="chart-sub">Distribution across intern statuses</p>
      <div class="donut-wrap">
        <svg viewBox="0 0 120 120" class="donut">
          {#each (() => {
            let offset = 0;
            return byStatus.map(s => {
              const pct  = (s.count / totalStatus) * 100;
              const r    = 45;
              const circ = 2 * Math.PI * r;
              const dash = (pct / 100) * circ;
              const gap  = circ - dash;
              const rot  = (offset / 100) * 360 - 90;
              offset += pct;
              return { ...s, dash, gap, rot, color: STATUS_COLORS[s.status] ?? '#9ca3af' };
            });
          })() as seg(seg)}
            <circle cx="60" cy="60" r="45" fill="none"
              stroke={seg.color} stroke-width="18"
              stroke-dasharray="{seg.dash} {seg.gap}"
              transform="rotate({seg.rot} 60 60)" />
          {/each}
          <circle cx="60" cy="60" r="36" fill="white"/>
          <text x="60" y="56" text-anchor="middle" font-size="14" font-weight="800" fill="#111827">{overview.total_interns}</text>
          <text x="60" y="68" text-anchor="middle" font-size="7" fill="#9ca3af">TOTAL</text>
        </svg>
        <div class="legend">
          {#each byStatus as s(s)}
            <div class="legend-item">
              <span class="ldot" style="background:{STATUS_COLORS[s.status] ?? '#9ca3af'}"></span>
              <span class="llabel">{s.status}</span>
              <span class="lval">{s.count}</span>
            </div>
          {/each}
        </div>
      </div>
    </div>

    <!-- Cohort bars -->
    <div class="card">
      <h3 class="chart-title">Interns per Cohort</h3>
      <p class="chart-sub">Year-over-year intake</p>
      <div class="cohort-chart">
        {#each byCohort as c(c)}
          <div class="cohort-col">
            <div class="cohort-val">{c.count}</div>
            <div class="cohort-bar-wrap">
              <div class="cohort-bar" style="height:{(c.count/maxCohort)*120}px"></div>
            </div>
            <div class="cohort-year">{c.cohort}</div>
          </div>
        {:else}<p class="empty">No data yet</p>{/each}
      </div>
    </div>

    <!-- Top mentors -->
    <div class="card">
      <h3 class="chart-title">Mentor Performance</h3>
      <p class="chart-sub">Intern allocation and avg. progress</p>
      <div class="mentor-list">
        {#each topMentors as m, i (m)}
          <div class="mentor-row">
            <div class="mrank">#{i+1}</div>
            <div class="mavatar">{m.name.split(' ').map(n=>n[0]).join('')}</div>
            <div class="minfo">
              <div class="mname">{m.name}</div>
              <div class="mbar-wrap"><div class="mbar" style="width:{(m.intern_count/maxMentor)*100}%"></div></div>
            </div>
            <div class="mstats">
              <div class="ms1">{m.intern_count} interns</div>
              <div class="ms2">{m.avg_progress ?? 0}% avg</div>
            </div>
          </div>
        {:else}<p class="empty">No mentors yet</p>{/each}
      </div>
    </div>
  </div>
</div>

<style>
  .page { max-width: 1200px; }
  .page-header { margin-bottom: 1.75rem; }
  h1 { font-size: 1.8rem; font-weight: 800; color: #111827; }
  .page-header p { color: #6b7280; font-size: 0.9rem; margin-top: 0.2rem; }
  .empty { color: #9ca3af; font-size: 0.88rem; }

  .overview-grid { display: grid; grid-template-columns: repeat(6,1fr); gap: 1rem; margin-bottom: 1.5rem; }
  .stat-card { background: white; border-radius: 12px; padding: 1.25rem; border: 1px solid #e5e7eb; }
  .stat-label { font-size: 0.7rem; font-weight: 700; color: #9ca3af; letter-spacing: 0.08em; margin-bottom: 0.4rem; }
  .stat-value { font-size: 1.9rem; font-weight: 800; margin-bottom: 0.2rem; }
  .stat-sub   { font-size: 0.75rem; color: #9ca3af; }

  .charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .card { background: white; border-radius: 14px; padding: 1.5rem; border: 1px solid #e5e7eb; }
  .chart-title { font-size: 1rem; font-weight: 700; color: #111827; margin-bottom: 0.2rem; }
  .chart-sub   { font-size: 0.78rem; color: #9ca3af; margin-bottom: 1.25rem; }

  .bar-chart { display: flex; flex-direction: column; gap: 0.85rem; }
  .bar-row   { display: flex; align-items: center; gap: 0.75rem; }
  .bar-label { font-size: 0.82rem; color: #374151; min-width: 130px; font-weight: 500; }
  .bar-track { flex: 1; height: 8px; background: #f3f4f6; border-radius: 99px; overflow: hidden; }
  .bar-fill  { height: 100%; background: linear-gradient(90deg,#1e3a8a,#3b82f6); border-radius: 99px; }
  .bar-val   { font-size: 0.82rem; font-weight: 700; color: #374151; min-width: 24px; text-align: right; }

  .donut-wrap { display: flex; align-items: center; gap: 2rem; }
  .donut { width: 140px; height: 140px; flex-shrink: 0; }
  .legend { display: flex; flex-direction: column; gap: 0.75rem; }
  .legend-item { display: flex; align-items: center; gap: 0.6rem; }
  .ldot  { width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; }
  .llabel { font-size: 0.82rem; color: #374151; flex: 1; }
  .lval   { font-size: 0.82rem; font-weight: 700; color: #111827; }

  .cohort-chart { display: flex; align-items: flex-end; gap: 1.5rem; height: 160px; padding-top: 1rem; }
  .cohort-col   { display: flex; flex-direction: column; align-items: center; flex: 1; height: 100%; }
  .cohort-val   { font-size: 0.78rem; font-weight: 700; color: #374151; margin-bottom: 0.3rem; }
  .cohort-bar-wrap { flex: 1; display: flex; align-items: flex-end; width: 100%; }
  .cohort-bar   { width: 100%; background: linear-gradient(180deg,#1e3a8a,#3b82f6); border-radius: 6px 6px 0 0; min-height: 4px; }
  .cohort-year  { font-size: 0.75rem; color: #9ca3af; margin-top: 0.4rem; font-weight: 600; }

  .mentor-list { display: flex; flex-direction: column; gap: 1rem; }
  .mentor-row  { display: flex; align-items: center; gap: 0.85rem; }
  .mrank  { font-size: 0.78rem; font-weight: 800; color: #9ca3af; min-width: 22px; }
  .mavatar { width: 36px; height: 36px; border-radius: 50%; background: #1e3a8a; color: white; display: flex; align-items: center; justify-content: center; font-size: 0.78rem; font-weight: 700; flex-shrink: 0; }
  .minfo  { flex: 1; }
  .mname  { font-size: 0.88rem; font-weight: 600; color: #111827; margin-bottom: 0.35rem; }
  .mbar-wrap { height: 5px; background: #f3f4f6; border-radius: 99px; overflow: hidden; }
  .mbar   { height: 100%; background: linear-gradient(90deg,#059669,#10b981); border-radius: 99px; }
  .mstats { text-align: right; }
  .ms1 { font-size: 0.8rem; font-weight: 700; color: #1e3a8a; }
  .ms2 { font-size: 0.72rem; color: #9ca3af; }
</style>
