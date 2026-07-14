
<script>
import {
    Search
  } from 'lucide-svelte';

  let { data } = $props();
</script>
<div class="page">

  <!-- HEADER -->
  <div class="topbar">
    <h1>Overview</h1>

    <div class="search-box">
    <Search size={18} />
      <input placeholder="Search interns or mentors..." />
    </div>

    <div class="profile">
      <span>Alex Rivers</span>
    </div>
  </div>

  <!-- STATS -->
  <div class="stats-grid">

    <div class="stat-card">
      <h4>TOTAL INTERNS</h4>
      <h1>{data.stats?.total_interns ?? 0}</h1>
      <p>Over 3 Years</p>
    </div>

    <div class="stat-card">
      <h4>ACTIVE MENTORS</h4>
      <h1>{data.stats?.total_mentors ?? 0}</h1>
      <p>Currently Assigned</p>
    </div>

    <div class="stat-card">
      <h4>SCHOOL REPRESENTATION</h4>

      {#each data.schools ?? [] as school}
        <div class="school-row">
          {school.school} ({school.percentage}%)
        </div>
      {/each}
    </div>

  </div>

  <!-- MIDDLE SECTION -->
  <div class="content-grid">

    <!-- PERFORMANCE -->
    <div class="performance-card">

      <div class="section-header">
        <div>
          <h2>Mentors Performance</h2>
          <p>Intern allocation per mentor</p>
        </div>

        <a href="/mentors">
          View Detailed Report →
        </a>
      </div>

      {#each data.mentors ?? [] as mentor}
        <div class="mentor-row">

          <div class="avatar">
            {mentor.name.charAt(0)}
          </div>

          <div class="mentor-content">

            <div class="mentor-header">
              <span>{mentor.name}</span>
              <span>{mentor.intern_count} Interns</span>
            </div>

            <div class="progress">
              <div
                class="progress-fill"
                style="width:{Math.min((mentor.intern_count/20)*100,100)}%"
              ></div>
            </div>

          </div>

        </div>
      {/each}

    </div>

    <!-- CONFIG -->
    <div class="config-card">

      <h2>System Configuration</h2>
      <p>Manage global platform settings</p>

      <div class="config-group">
        <label for="logo">COMPANY LOGO</label>

        <div class="upload-box">
          Upload new logo
        </div>
      </div>

      <div class="config-group">
        <label for="address">COMPANY ADDRESS</label>

        <div class="config-input">
          123 Innovation Way, Tech Park, CA 94043
        </div>
      </div>

      <div class="config-group">
        <label for="email">SYSTEM EMAIL</label>

        <div class="config-input">
          notifications@interntrack.com
        </div>
      </div>

      <button class="save-btn">
        Save Configurations
      </button>

    </div>

  </div>

  <!-- AUDIT -->
  <div class="audit-card-main">

    <div class="audit-header">
      <h2>Audit Log</h2>

      <span class="badge">
        Live Feed
      </span>
    </div>

    <div class="audit-grid">

      {#each data.logs ?? [] as log}

        <div class="audit-item">

          <small>{log.created_at}</small>

          <h4>{log.action}</h4>

          <p>{log.category}</p>

        </div>

      {/each}

    </div>

  </div>

</div>