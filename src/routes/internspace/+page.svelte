<script>
 
  let selectedFile = null;
  let uploading = false;

  let tasks = [
    {
      title: 'Finalize User Interview Synthesis',
      description: 'Analyze 5 sets of qualitative data from the Q3 discovery phase.',
      status: 'OVERDUE',
      deadline: 'Sept 12',
      completed: false
    },
    {
      title: 'Component Library Audit',
      description: 'Check consistency of primary button variants across all viewports.',
      status: 'IN PROGRESS',
      deadline: 'Sept 28',
      completed: false
    },
    {
      title: 'Draft Mid-term Presentation',
      description: 'Slide deck for the leadership review meeting.',
      status: 'COMPLETED',
      deadline: '',
      completed: true
    },
    {
      title: 'Weekly Reflection Log',
      description: 'Submit reflections on soft skills development and technical hurdles.',
      status: 'IN PROGRESS',
      deadline: 'Oct 02',
      completed: false
    }
  ];

  function chooseFile(event) {
    selectedFile = event.target.files[0];
  }

  async function submitReport() {
    if (!selectedFile) {
      alert("Please select a PDF or DOCX file.");
      return;
    }

    const formData = new FormData();
    formData.append("report", selectedFile);

    uploading = true;

    try {
      const response = await fetch("/api/reports/upload", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (response.ok) {
        alert("Report uploaded successfully!");
        selectedFile = null;
      } else {
        alert(result.error);
      }
    } catch (err) {
      alert("Upload failed.");
      console.error(err);
    }

    uploading = false;
  }
</script>

<div class="page">

  <!-- Header -->
  <header class="topbar">
    <h1 class="logo">InternTrack</h1>

    <div class="profile">
      <div class="notification">🔔</div>

      <div class="user-info">
        <h3>Alex Chen</h3>
        <p>UX Design Intern</p>
      </div>

      <img
        src="https://i.pravatar.cc/40"
        alt="profile"
        class="avatar"
      />
    </div>
  </header>

  <!-- Welcome -->
  <section class="welcome">
    <div>
      <h1>Welcome back, Alex</h1>
      <p>You are currently in Week 12 of your 16-week program.</p>
    </div>

    <div class="progress-box">
      <span>OVERALL PROGRESS</span>
      <h2>75%</h2>
    </div>
  </section>

  <!-- Progress -->
  <div class="progress-bar">
    <div class="progress"></div>
  </div>

  <!-- Main -->
  <div class="main-content">

    <!-- Left -->
    <div class="left-column">

      <!-- Internship Details -->
      <div class="card internship-card">
        <h2>Internship Details</h2>

        <div class="detail">
          <div>
            <strong>MENTOR</strong>
            <h3>Sarah Jenkins</h3>
            <p>Lead Product Designer</p>
          </div>
        </div>

        <div class="detail">
          <div>
            <strong>TIMELINE</strong>
            <h3>Jun 15 — Oct 15, 2024</h3>
          </div>
        </div>

        <div class="detail">
          <div>
            <strong>DEPARTMENT</strong>
            <h3>Product & Design</h3>
          </div>
        </div>
      </div>

      <!-- Final Report -->
      <div class="card report-card">

        <h2>📄 Final Report</h2>

        <p>
          Submit your final internship summary and case studies.
        </p>

        <input
  id="report"
  type="file"
  accept=".pdf,.doc,.docx"
  hidden
  on:change={chooseFile}
/>

<label class="upload-box" for="report">
  <span>☁️</span>

  {#if selectedFile}
    <h3>{selectedFile.name}</h3>
    <p>Click to choose another file</p>
  {:else}
    <h3>Drag & Drop File</h3>
    <p>PDF or DOCX (Max 25MB)</p>
  {/if}
</label>

<button
  class="submit-btn"
  on:click={submitReport}
  disabled={uploading}
>
  {uploading ? "Uploading..." : "Submit Report"}
</button>
    </div>

    <!-- Right -->
    <div class="right-column">

      <div class="task-header">
        <h2>Priority Tasks</h2>

        <div class="task-tabs">
          <button class="active-tab">All Tasks</button>
          <button>Completed</button>
        </div>
      </div>

      <!-- Tasks -->
      {#each tasks as task}
        <div class:completed={task.completed} class="task-card">

          <div class="checkbox"></div>

          <div class="task-info">
            <div class="title-row">
              <h3>{task.title}</h3>

              <span class="status">
                {task.status}
              </span>
            </div>

            <p>{task.description}</p>
          </div>

          <div class="deadline">
            <h4>{task.deadline}</h4>
            {#if !task.completed}
              <span>DEADLINE</span>
            {/if}
          </div>

        </div>
      {/each}

      <!-- Motivation -->
      <div class="motivation-card">
        <div>
          <h2>You're doing great, Alex!</h2>

          <p>
            You have completed 12 tasks this month.
            Keep the momentum for your final review.
          </p>
        </div>

        <div class="image-box"></div>
      </div>

    </div>

  </div>

  <!-- Footer -->
  <footer>
    © 2024 InternTrack Management Systems.
    All rights reserved.
  </footer>

</div>

<style>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :global(body) {
    font-family: Arial, sans-serif;
    background: #f5f5fb;
    color: #111827;
  }

  .page {
    padding: 40px 60px;
    
    
  }

  /* HEADER */

  .topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .logo {
    color: #1d4ed8;
    font-size: 2rem;
  }

  .profile {
    display: flex;
    align-items: center;
    gap: 15px;
  }

  .user-info h3 {
    font-size: 1rem;
  }

  .user-info p {
    color: gray;
    font-size: 0.9rem;
  }

  .avatar {
    width: 45px;
    height: 45px;
    border-radius: 50%;
  }

  /* WELCOME */

  .welcome {
    display: flex;
    justify-content: space-between;
    margin-top: 50px;
  }

  .welcome h1 {
    font-size: 3rem;
    margin-bottom: 10px;
  }

  .welcome p {
    color: #555;
    font-size: 1.1rem;
  }

  .progress-box {
    text-align: right;
  }

  .progress-box span {
    color: #1d4ed8;
    font-weight: bold;
  }

  .progress-box h2 {
    font-size: 3rem;
    color: #1d4ed8;
  }

  /* PROGRESS BAR */

  .progress-bar {
    width: 70%;
    height: 20px;
    background: #dbe4ff;
    border-radius: 20px;
    margin-top: 30px;
    overflow: hidden;
  }

  .progress {
    width: 75%;
    height: 100%;
    background: linear-gradient(to right, #0f766e, #34d399);
    border-radius: 20px;
  }

  /* MAIN */

  .main-content {
    display: flex;
    gap: 30px;
    margin-top: 40px;
  }

  .left-column {
    width: 20%;
    display: flex;
    flex-direction: column;
    gap: 25px;
  }

  .right-column {
    width: 70%;
  }

  /* CARDS */

  .card {
    background: white;
    border-radius: 10px;
    padding: 20px;
    width: 100%;
    height: 60%;
  }

  .internship-card h2,
  .report-card h2 {
    margin-bottom: 30px;
  }

  .detail {
    margin-bottom: 25px;
  }

  .detail strong {
    color: gray;
    font-size: 0.8rem;
  }

  .detail h3 {
    margin-top: 8px;
  }

  /* REPORT */

  .report-card {
    border: 2px dashed #d1d5db;
    background: #f6f7ff;
  }

  .report-card p {
    margin-top: 10px;
    color: #555;
  }

  .upload-box {
    margin-top: 25px;
    background: white;
    padding: 40px;
    border-radius: 12px;
    text-align: center;
    width: 70%;
     cursor: pointer;
    border: 2px dashed #d1d5db;
  }
  .upload-box:hover {
  border-color: #1d4ed8;
}
  .upload-box span {
    font-size: 1rem;
  }

  .upload-box h3 {
    margin-top: 10px;
  }

  .submit-btn {
    width: 70%;
    margin-top: 25px;
    padding: 16px;
    border: none;
    border-radius: 12px;
    background: #1d4ed8;
    color: white;
    font-size: 1rem;
    cursor: pointer;
  }

  /* TASKS */

  .task-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
  }

  .task-tabs {
    display: flex;
    gap: 10px;
  }

  .task-tabs button {
    border: none;
    padding: 10px 18px;
    border-radius: 20px;
    cursor: pointer;
    background: transparent;
  }

  .active-tab {
    background: #dbe4ff !important;
    color: #1d4ed8;
  }

  .task-card {
    background: white;
    padding: 25px;
    border-radius: 18px;
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 20px;
  }

  .checkbox {
    width: 28px;
    height: 28px;
    border: 2px solid gray;
    border-radius: 8px;
  }

  .task-info {
    flex: 1;
  }

  .title-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .status {
    padding: 5px 10px;
    border-radius: 12px;
    font-size: 0.7rem;
    background: #e0e7ff;
    color: #4338ca;
  }

  .task-info p {
    margin-top: 10px;
    color: #555;
  }

  .deadline {
    text-align: right;
  }

  .deadline h4 {
    color: #dc2626;
  }

  .deadline span {
    color: gray;
    font-size: 0.8rem;
  }

  .completed {
    opacity: 0.6;
    text-decoration: line-through;
  }

  /* MOTIVATION */

  .motivation-card {
    margin-top: 30px;
    background: #dfe0ff;
    border-radius: 20px;
    padding: 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .motivation-card p {
    margin-top: 12px;
    color: #4338ca;
  }

  .image-box {
    width: 130px;
    height: 100px;
    border-radius: 15px;
    background: linear-gradient(
      135deg,
      #93c5fd,
      #1e3a8a
    );
  }

  /* FOOTER */

  footer {
    margin-top: 60px;
    text-align: center;
    color: gray;
    padding: 30px 0;
    border-top: 1px solid #ddd;
  }

  /* RESPONSIVE */

  @media (max-width: 1000px) {
    .main-content {
      flex-direction: column;
    }

    .left-column,
    .right-column {
      width: 100%;
    }

    .welcome {
      flex-direction: column;
      gap: 20px;
    }
  }
</style>