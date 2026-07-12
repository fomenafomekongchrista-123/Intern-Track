
<!-- <div class="page">

  <!-- NAVBAR -->
  <nav class="navbar">
    <h1 class="logo">InternTrack</h1>

    <ul class="links">
      <li>Features</li>
      <li>Security</li>
      <li>Support</li>
    </ul>

    <button class="signup" onclick={() => goto('/signUp')}>
      Sign Up
    </button>
  </nav>

  <!-- CENTER LOGIN CARD -->
  <main class="container">

    <h2>Sign in to InternTrack</h2>
    <p class="subtitle">Enter your credentials to access your portal</p>

    <form onsubmit={handleLogin}>

      <!-- USERNAME -->
      <label for ="username">Username</label>
      <div class="input-box">
        <User size={18} />
        <input
          id="username"
          name="username"
          type="text"
          bind:value={username}
          placeholder="LEA123"
          required
        />
      </div>

      {#if error}
        <p class="error">{error}</p>
      {/if}

      <!-- PASSWORD -->
      <label for ="password">Password</label>
      <div class="input-box">
        <Lock size={18} />
        <input
          id="password"
          name=password
          type={showPassword ? 'text' : 'password'}
          bind:value={password}
          placeholder="••••••••"
          required
        />
      </div>

      <button class="login-btn" disabled={loading}>
        {loading ? 'Logging in...' : 'Login →'}
      </button>

    </form>

  </main>

  <!-- FOOTER -->
  <footer class="footer">
    <div class="left">InternTrack</div>

    <ul class="bottom">
      <li>Privacy Policy</li>
      <li>Terms of Service</li>
      <li>Security Architecture</li>
    </ul>

    <div class="right">
      © 2026 InternTrack. Secure Enterprise Portal
    </div>
  </footer>

</div>

<style>

/* PAGE */
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f7f9ff;
  font-family: Arial, sans-serif;
}

/* NAVBAR */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 40px;
  background: white;
}

.logo {
  color: #1a3daa;
  font-size: 22px;
  font-weight: bold;
}

.links {
  display: flex;
  gap: 25px;
  list-style: none;
  color: #333;
}

.signup {
  background: #00288f;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 12px;
  cursor: pointer;
}

/* CENTER CONTAINER */
.container {
  width: 420px;
  margin: auto;
  background: white;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
  text-align: center;
}

h2 {
  margin-bottom: 8px;
}

.subtitle {
  font-size: 13px;
  color: gray;
  margin-bottom: 20px;
}

/* INPUT */
label {
  display: block;
  text-align: left;
  margin-top: 15px;
  font-weight: 600;
}

.input-box {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f0f3ff;
  padding: 10px;
  border-radius: 12px;
  margin-top: 6px;
  border: 1px solid white;
}

.input-box input {
  border: none;
  outline: none;
  background: transparent;
  width: 100%;
}

/* BUTTON */
.login-btn {
  margin-top: 25px;
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 14px;
  background: #1a3daa;
  color: white;
  font-size: 16px;
  cursor: pointer;
}

.login-btn:hover {
  background: #274bcc;
}

/* ERROR */
.error {
  color: red;
  font-size: 12px;
  margin-top: 5px;
}

/* FOOTER */
.footer {
  display: flex;
  justify-content: space-between;
  padding: 18px 40px;
  background: white;
  margin-top: auto;
  font-size: 13px;
  color: gray;
}

.bottom {
  display: flex;
  gap: 20px;
  list-style: none;
}

</style>





























<div class="page">
  <aside class="sidebar">
    <div class="brand">
      <div class="brand-icon">IT</div>
      <div>
        <h1>InternTrack</h1>
        <p>Management portal</p>
      </div>
    </div>

    <nav class="nav-menu">
      <button class="nav-item active">
        <span class="nav-icon">▦</span>
        <span>Dashboard</span>
      </button>
      <button class="nav-item">
        <span class="nav-icon">👥</span>
        <span>Interns</span>
      </button>
      <button class="nav-item">
        <span class="nav-icon">🎓</span>
        <span>Mentors</span>
      </button>
      <button class="nav-item">
        <span class="nav-icon">📊</span>
        <span>Statistics</span>
      </button>
      <button class="nav-item">
        <span class="nav-icon">⚙️</span>
        <span>Settings</span>
      </button>
    </nav>
  </aside>

  <main class="dashboard">
    <header class="topbar">
      <div class="search-wrap">
        <span class="search-icon">🔍</span>
        <input type="search" placeholder="Search interns or tasks...." />
      </div>
      <div class="profile-summary">
        <div class="profile-text">
          <span>Prof. Sarah Jenkins</span>
          <small>Senior Mentor</small>
        </div>
        <div class="avatar">SJ</div>
      </div>
    </header>

    <section class="hero">
      <div>
        <h2>Mentor Dashboard</h2>
        <p>Good morning Sarah. Here’s what’s happening with your interns today.</p>
      </div>
    </section>

    <section class="overview-cards">
      <article class="stat-card">
        <div>
          <div class="stat-label">Active Interns</div>
          <div class="stat-value">4</div>
        </div>
        <div class="stat-icon">👥</div>
      </article>
      <article class="stat-card">
        <div>
          <div class="stat-label">Completed</div>
          <div class="stat-value">12</div>
        </div>
        <div class="stat-icon">✔️</div>
      </article>
      <article class="stat-card">
        <div>
          <div class="stat-label">Tasks in Progress</div>
          <div class="stat-value">25</div>
        </div>
        <div class="stat-icon">📅</div>
      </article>
    </section>

    <section class="content-grid">
      <div class="primary-panel">
        <div class="panel-heading">
          <h3>My Interns</h3>
          <button class="link-button">View All</button>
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
            <tr>
              <td>
                <div class="intern-cell">
                  <span class="avatar-circle">A</span>
                  <div>
                    <strong>Adams Joy</strong>
                  </div>
                </div>
              </td>
              <td>Master 1</td>
              <td>
                <div class="progress-group">
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: 88%;"></div>
                  </div>
                  <span>88%</span>
                </div>
              </td>
              <td><span class="status in-progress">In Progress</span></td>
            </tr>
            <tr>
              <td>
                <div class="intern-cell">
                  <span class="avatar-circle">W</span>
                  <div>
                    <strong>Wiliam Chen</strong>
                  </div>
                </div>
              </td>
              <td>Master 2</td>
              <td>
                <div class="progress-group">
                  <div class="progress-bar">
                    <div class="progress-fill secondary" style="width: 82%;"></div>
                  </div>
                  <span>82%</span>
                </div>
              </td>
              <td><span class="status in-progress">In Progress</span></td>
            </tr>
            <tr>
              <td>
                <div class="intern-cell">
                  <span class="avatar-circle">B</span>
                  <div>
                    <strong>Bradon Kay</strong>
                  </div>
                </div>
              </td>
              <td>Bachelor 3</td>
              <td>
                <div class="progress-group">
                  <div class="progress-bar">
                    <div class="progress-fill tertiary" style="width: 55%;"></div>
                  </div>
                  <span>55%</span>
                </div>
              </td>
              <td><span class="status in-progress">In Progress</span></td>
            </tr>
          </tbody>
        </table>

        <div class="report-cards">
          <article class="report-card">
            <div class="report-header">
              <span class="report-title">WEEKLY LOG</span>
              <small>Adams Joy</small>
            </div>
            <div class="report-actions">
              <button class="primary-button">Validate</button>
              <button class="secondary-button">Review</button>
            </div>
          </article>
          <article class="report-card">
            <div class="report-header">
              <span class="report-title">MID-TERM EVALUATION</span>
              <small>Wiliam Chen</small>
            </div>
            <div class="report-actions">
              <button class="primary-button">Validate</button>
              <button class="secondary-button">Review</button>
            </div>
          </article>
        </div>
      </div>

      <aside class="secondary-panel">
        <div class="deadline-card">
          <div class="panel-header">
            <h3>Upcoming Deadlines</h3>
            <span class="alert-icon">🔔</span>
          </div>
          <div class="deadline-item primary">
            <span class="deadline-date">OCT 24</span>
            <div>
              <strong>Final Report Submission</strong>
            </div>
          </div>
          <div class="deadline-item secondary">
            <span class="deadline-date">OCT 21</span>
            <div>
              <strong>Phase 2 Documentation</strong>
            </div>
          </div>
          <div class="deadline-item accent">
            <span class="deadline-date">OCT 24</span>
            <div>
              <strong>Mentorship Synch-UP</strong>
            </div>
          </div>
          <button class="view-calendar">View Full Calendar</button>
        </div>

        <div class="performance-card">
          <div>
            <p>Mentor performance</p>
            <strong>97%</strong>
            <p>increased compared to the previous years</p>
          </div>
          <div class="performance-graphic">↗</div>
        </div>
      </aside>
    </section>
  </main>
</div>

<style>
  :global(body) {
    margin: 0;
    font-family: Inter, system-ui, sans-serif;
    background: #eef3fb;
  }

  .page {
    display: flex;
    min-height: 100vh;
    gap: 24px;
    padding: 24px;
    box-sizing: border-box;
  }

  .sidebar {
    width: 250px;
    padding: 28px;
    border-radius: 30px;
    background: #eef6ff;
    display: flex;
    flex-direction: column;
    gap: 32px;
  }

  .brand {
    display: flex;
    gap: 14px;
    align-items: center;
  }

  .brand-icon {
    width: 46px;
    height: 46px;
    border-radius: 18px;
    background: #2563eb;
    color: white;
    display: grid;
    place-items: center;
    font-weight: 700;
  }

  .brand h1 {
    margin: 0;
    font-size: 20px;
  }

  .brand p {
    margin: 4px 0 0;
    color: #2563eb;
    font-size: 13px;
  }

  .nav-menu {
    display: grid;
    gap: 14px;
  }

  .nav-item {
    width: 100%;
    border: none;
    border-radius: 18px;
    padding: 16px;
    text-align: left;
    background: transparent;
    color: #334e68;
    display: flex;
    align-items: center;
    gap: 14px;
    cursor: pointer;
    font-size: 15px;
    transition: background 0.2s ease, color 0.2s ease;
  }

  .nav-item:hover,
  .nav-item.active {
    background: #dbeafe;
    color: #1d4ed8;
  }

  .dashboard {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
  }

  .search-wrap {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 18px;
    background: white;
    border: 1px solid #d9e2ef;
    border-radius: 20px;
  }

  .search-wrap input {
    border: none;
    outline: none;
    width: 100%;
    font-size: 15px;
    color: #102a43;
    background: transparent;
  }

  .profile-summary {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 18px;
    background: white;
    border-radius: 20px;
    border: 1px solid #d9e2ef;
  }

  .profile-text span {
    display: block;
    font-weight: 700;
    font-size: 14px;
  }

  .profile-text small {
    color: #64748b;
    font-size: 12px;
  }

  .avatar {
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    border-radius: 16px;
    background: #2563eb;
    color: white;
    font-weight: 700;
  }

  .hero h2 {
    margin: 0 0 10px;
    font-size: 34px;
  }

  .hero p {
    margin: 0;
    color: #64748b;
    max-width: 640px;
  }

  .overview-cards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  .stat-card {
    background: white;
    border-radius: 28px;
    padding: 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    box-shadow: 0 24px 50px rgba(15, 23, 42, 0.06);
  }

  .stat-label {
    color: #64748b;
    font-size: 13px;
    margin-bottom: 10px;
  }

  .stat-value {
    font-size: 32px;
    font-weight: 700;
    color: #0f172a;
  }

  .stat-icon {
    width: 56px;
    height: 56px;
    border-radius: 18px;
    display: grid;
    place-items: center;
    background: #eef2ff;
    font-size: 22px;
  }

  .content-grid {
    display: grid;
    grid-template-columns: 1.6fr 0.95fr;
    gap: 24px;
  }

  .primary-panel,
  .secondary-panel {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .panel-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  .panel-heading h3 {
    margin: 0;
    font-size: 18px;
  }

  .link-button {
    border: none;
    background: transparent;
    color: #2563eb;
    font-weight: 700;
    cursor: pointer;
  }

  .intern-table {
    width: 100%;
    border-collapse: collapse;
    border-radius: 28px;
    overflow: hidden;
    box-shadow: 0 24px 50px rgba(15, 23, 42, 0.06);
  }

  .intern-table thead {
    background: #f8fafc;
  }

  .intern-table th,
  .intern-table td {
    padding: 18px 20px;
    text-align: left;
    font-size: 14px;
    color: #334e68;
  }

  .intern-table tr:not(:last-child) td {
    border-bottom: 1px solid #e2e8f0;
  }

  .intern-cell {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .avatar-circle {
    width: 42px;
    height: 42px;
    border-radius: 14px;
    background: #e2e8f0;
    display: grid;
    place-items: center;
    font-weight: 700;
    color: #0f172a;
  }

.intern-table th,
  .intern-table td {
    padding: 18px 20px;
    text-align: left;
    font-size: 14px;
    color: #334e68;
  }

  .intern-table tr:not(:last-child) td {
    border-bottom: 1px solid #e2e8f0;
  }

  .intern-cell {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .progress-fill.secondary {
    background: linear-gradient(90deg, #0ea5e9, #2563eb);
  }

  .progress-fill.tertiary {
    background: linear-gradient(90deg, #7c3aed, #1d4ed8);
  }

  .status {
    display: inline-flex;
    align-items: center;
    padding: 8px 14px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
  }

  .status.in-progress {
    background: #dcfce7;
    color: #166534;
  }

  .report-cards {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }

  .report-card,
  .deadline-card,
  .performance-card {
    background: white;
    border-radius: 28px;
    padding: 24px;
    box-shadow: 0 24px 50px rgba(15, 23, 42, 0.06);
  }

  .report-header {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .report-title {
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #2563eb;
    font-weight: 700;
  }

  .report-actions {
    display: flex;
    gap: 12px;
  }

  .primary-button,
  .secondary-button {
    border: none;
    border-radius: 16px;
    padding: 14px 0;
    font-weight: 700;
    cursor: pointer;
    flex: 1;
  }

  .primary-button {
    background: #2563eb;
    color: white;
  }

  .secondary-button {
    background: #f1f5f9;
    color: #334e68;
  }

  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  .panel-header h3 {
    margin: 0;
  }

  .alert-icon {
    font-size: 18px;
  }

  .deadline-item {
    display: flex;
    align-items: center;
    gap: 16px;
    border-radius: 22px;
    padding: 16px;
  }

  .deadline-item.primary {
    background: #f8fafc;
  }

  .deadline-item.secondary {
    background: #f9f5ff;
  }

  .deadline-item.accent {
    background: #eff9ff;
  }

  .deadline-date {
    min-width: 64px;
    min-height: 64px;
    display: grid;
    place-items: center;
    border-radius: 18px;
    background: #f8fafc;
    font-size: 13px;
    font-weight: 700;
    color: #2563eb;
  }

  .view-calendar {
    width: 100%;
    border: 1px solid #d9e2ef;
    border-radius: 18px;
    padding: 14px 18px;
    background: white;
    color: #2563eb;
    font-weight: 700;
    cursor: pointer;
  }

  .performance-card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 16px;
  }

  .performance-card p {
    margin: 0;
    color: #64748b;
  }

  .performance-card strong {
    display: block;
    margin: 10px 0 6px;
    font-size: 40px;
    color: #0f172a;
  }

  .performance-graphic {
    height: 140px;
    border-radius: 24px;
    background: linear-gradient(135deg, #2563eb, #22c55e);
    color: white;
    display: grid;
    place-items: center;
    font-size: 44px;
  }
</style>