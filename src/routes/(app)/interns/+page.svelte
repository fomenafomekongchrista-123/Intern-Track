

<script>
import {enhance} from '$app/forms';
import {goto} from '$app/navigation';
import {
    Search
  } from 'lucide-svelte';



 let { data,form } = $props();
 
let selectedYear=$state(data.filters?.year ||'all');
let selectedMentor=$state(data.filters?.mentor_id ||'all');
let selectedStatus=$state(data.filters?.status ||'all');
let selectedSchool=$state(data.filters?.school ||'all');
let showModal=$state(false);

let interns=$derived(data.interns);
let mentors=$derived(data.mentors);
let years=$derived(data.years);
let schools=$derived(data.schools);
let total=$derived(data.total);
let totalPages=$derived(data.totalpages);
let currentPage=$derived(data.Page);

function applyFilters(){
  const params=new URLSearchParams();
  if(selectedYear!=='all')params.set('year',selectedYear);
  if(selectedMentor!=='all')params.set('mentor_id',selectedMentor);
  if(selectedStatus!=='all')params.set('status',selectedStatus);
  if(selectedSchool!=='all')params.set('school',selectedSchool);
  goto(`/internlist?${params.toString()}`);
}
function status(status){
  return{
    ACTIVE: 'badge-active',
   ONBOARDING: 'badge-onboarding',
    COMPLETED: 'badge-completed',
  }[status]?? 'badge-default';
}

</script>
<div class="page">


<!--intern Modal-->
{#if showModal}
<div class="modal-overlay" role="button" tabindex="0" onclick={()=>showModal=false} onkeydown={()=>showModal=false}>
  <div class="modal" role="dialog"  tabindex="-1" onclick={(e)=>e.stopPropagation()} onkeydown={(e)=>e.stopPropagation()}>
  <div class="modal-header">
    <h2>Add New Intern</h2>
    <button class="modal-close" onclick={()=>showModal=false}>X</button>
  </div>
  {#if form?.error}
  <div class="alert error">{form.error}</div>
  
  {/if}
  {#if form?.success}
  <div class="alert error">{form.success}</div>
  
  {/if}
  
  <form
	method="POST"

	use:enhance={({ form }) => {
		return async ({ update, result }) => {
			if (result.type === 'success') {
				await update();
				showModal = false;
			}
		};
	}}
>
    <div class="form-grid">
      <div class="field">
        <label for="name">Full Name</label>
        <input name="name" type="text" placeholder="interns name" required />
      </div>
      <div class="field">
        <label for="name">Email</label>
        <input type="email" name="email"  placeholder="interns email" required />
      </div>
      <div class="field">
        <label for="name">School</label>
        <input type="text" name="school"  placeholder="interns school" required />
      </div>
      <div class="field">
        <label for="name">Cohort Year</label>
        <input
    type="number"
    name="cohort"
    min="2000"
    max="2100"
    placeholder="2026"
    required
/>
      </div>
      <div class="field">
        <label for="name">Start Date</label>
        <input  type="date" name="start_date"  placeholder="Enter the end date">
      </div>
      <div class="field">
        <label for="name">End Date</label>
        <input type="date" name="end_date" placeholder="Enter the end date">
      </div>
     <div class="field">
    <label for="mentor_id">Mentor</label>

    <select name="mentor_id" id="mentor_id">

        <option value="">
            No mentor yet
        </option>

        {#each mentors as mentor (mentor.id)}

            <option value={mentor.id}>
                {mentor.fullname}
            </option>

        {/each}

    </select>
</div>

      <div class="field">
        <label for="name">Status</label>
        <select name="status" id="">
          <option value="ONBOARDING">onboarding</option>
          <option value="ACTIVE">active</option>
          <option value="COMPLETED">completed</option>
        </select>
      </div>
    </div>
    <div class="modal-actions">
      <button type="button" class="btn-secondary"onclick={()=>showModal=false}>Cancel</button>
      <button type="submit" class="btn-primary">Add Interns</button>
    </div>
  </form>
  </div>
  </div>
{/if}

  <!-- Main Content -->
  <main class="main-content">
    <!-- Top Bar -->
    <div class="topbar">
      
      <div class="search-box">
          <Search size={18} />
        <input type="search" placeholder="Search records..." />
      </div>

      <div class="profile">
        <div class="notification">🔔</div>

        <div class="profile-info">
          <div>
            <h4>Alex Rivera</h4>
            <p>ADMin</p>
          </div>

          
        </div>
      </div>
    </div>

    <!-- Header -->
    <div class="page-header">
      <div>
        <p class="breadcrumb">MANAGEMENT / INTERNS</p>
        <h1>Active Interns</h1>
      </div>

      <button class="btn-primary" onclick={() => showModal=true}>
        👥 Add New Intern
      </button>
    </div>

    <!-- Filters -->
    <div class="filters">
      <div class="filter-group">
        <label for="year">YEAR</label>
        <select bind:value={selectedYear}>
        {#each years as y(y)}
          <option value={y}>{y}</option>
        {/each}
          
        </select>
      </div>

      <div class="filter-group">
        <label for="mentor">MENTOR</label>
        <select bind:value={selectedMentor}>
        <option value="all"> All Mentors</option>
        {#each mentors as m (m)}
          <option value={m.id}>{m.fullname}</option>
        {/each}
        </select>
      </div>

      <div class="filter-group">
        <label for="status">STATUS</label>
       <select bind:value={selectedStatus}>
        <option value="all"> All Statuses</option>
        <option value="active"> Active</option>
        <option value="onboarding"> Onboarding</option>
        <option value="completed"> Completed</option>
      </select>
      </div>

      <div class="filter-group">
        <label for="establishment">ESTABLISHMENT</label>
        <select bind:value={selectedYear}>
        {#each schools as s(s)}
          <option value={s}>{s}</option>
        {/each}
        </select>
      </div>

      <button class="btn-apply" onclick={applyFilters}>
        Apply Filters
      </button>
    </div>

    <!-- Table -->
    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th>INTERN NAME</th>
            <th>SCHOOL</th>
            <th>PERIOD</th>
            <th>MENTOR</th>
            <th>PROGRESS</th>
            <th>STATUS</th>
          </tr>
        </thead>

        <tbody>
          {#each interns as intern(intern.id)}
            <tr>
              <td>
                <div class="intern-name">
                  <div class="avatar">
                    {intern.initials}
                  </div>

                  <div>
                    <h3>{intern.fullname}</h3>
                    <p>{intern.email}</p>
                  </div>
                </div>
              </td>

              <td class="intern-school">
                {intern.school}
              </td>

              <td>
                <div class="period">
                  <strong>{intern.start_date}-{intern.end_date}</strong>
                  <p>{intern.year}</p>
                  <span>COHORT</span>
                </div>
              </td>

              <td>
                <div class="mentor-cell">
                {#if intern.mentor_fullname}
                  <div class="mentor-avatar">👤</div>
                  {initials (intern.mentor_fullname)}
                  <span>{intern.mentor_fullname}</span>
                  {:else}
                  <span class="no-mentor">No Mentor Assigned</span>
                  {/if}
                </div>
              </td>

              <td>
                <div class="progress-wrapper">
                  <span>{intern.progress}%</span>

                  <div class="progress-bar">
                    <div
                      class="progress-fill"
                      style={`width:${intern.progress}%`}
                    ></div>
                  </div>
                </div>
              </td>

              <td>
                <span class={`status ${intern.statusClass}`}>
                  {intern.status}
                </span>
              </td>
            </tr>
            {:else}
            <tr>
              <td colspan="6" class="empty">no interns found for the selected filters.</td>
            </tr>
          {/each}
        </tbody>
      </table>

      <!-- Footer -->
      <div class="table-footer">
      <span class="count">
        
      </span>
       

        <div class="pagination">
          <button class="page-btn" disabled={currentPage===1} onclick={()=>goToPage(currentPage-1)}>‹</button>
          <button class="active-page">1</button>
          <button>2</button>
          <button>3</button>
          <button>›</button>
        </div>
      </div>
    </div>
  </main>
</div>

<style>
.page {
  font-family: Arial, sans-serif;
  background: linear-gradient(to bottom, #F8F9FD, #F8F9FD);
  
  display: flex;
  min-height: 50vh;
  width: 100%;
  box-sizing: border-box;
}


  /* Main */

  .main-content {
    flex: 1;
    padding: 28px 42px;
  }

  .topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .search-box{
  flex:1;
}

.search-box input{
  width:100%;
  max-width:350px;
  padding:14px;
  border:none;
  border-radius:12px;
  background:#eef2ff;
}
 

  .profile {
    display: flex;
    align-items: center;
    gap: 24px;
  }

  .notification {
    font-size: 22px;
  }

  .profile-info {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .profile-info h4 {
    margin: 0;
    color: #18337c;
    font-size: 18px;
  }

  .profile-info p {
    margin: 0;
    font-size: 13px;
    color: #7d8796;
    text-align: right;
  }

  .profile-info img {
    width: 54px;
    height: 54px;
    border-radius: 14px;
  }

  /* Header */

  .page-header {
    margin-top: 50px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .breadcrumb {
    color: #98a2b3;
    letter-spacing: 2px;
    font-size: 10px;
    font-weight: 700;
    margin-top: 0;
  }

  .page-header h1 {
    margin: 8px 0 0;
    font-size: 30px;
    color: #101828;
  }
  .modal-close{
    margin-left: auto;
    height: 50px;
    padding: 0 20px;
    border-radius: 12px;
    border: 1px solid #d7deea;
    background: rgb(228, 91, 91);
  }


  .btn-primary {
    background: #1741bf;
    color: white;
    border: none;
    padding: 10px 18px;
    border-radius: 14px;
    font-size: 10px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 10px 20px rgba(23, 65, 191, 0.2);
  }
  .btn-secondary{
    background: #cf3d3d;
    color: white;
    border: none;
    padding: 10px 18px;
    border-radius: 14px;
    font-size: 10px;
    font-weight: 700;
    cursor: pointer;
  }
  .modal-overlay{
    position:fixed;
    inset:0;
    background:rgba(0,0,0,.45);

    display:flex;
    justify-content:center;
    align-items:center;

    z-index:999;
}

.modal{

    width:800px;

    max-width:95%;

    background:white;

    border-radius:20px;

    padding:30px;

    box-shadow:0 20px 60px rgba(0,0,0,.25);

}

@keyframes popup{

    from{
        transform:scale(.9);
        opacity:0;
    }

    to{
        transform:scale(1);
        opacity:1;
    }

}
.form-grid{

    display:grid;

    grid-template-columns:1fr 1fr;

    gap:20px;

    margin-top:20px;

}

.field{

    display:flex;

    flex-direction:column;

}

.field label{

    margin-bottom:8px;

    font-weight:600;

}

.field input,
.field select{

    padding:14px;

    border:1px solid #ddd;

    border-radius:10px;

    font-size:15px;

}
 .modal-actions{

    display:flex;

    justify-content:flex-end;

    gap:15px;

    margin-top:30px;
    border-radius: 5px;
    border: none;

}


  /* Filters */

  .filters {
    margin-top: 20px;
    background: #eef2fb;
    padding: 20px;
    border-radius: 16px;
    display: flex;
    gap: 24px;
    align-items: flex-end;
  }
 
  .filter-group {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .filter-group label {
    font-size: 15px;
    color: #7c8798;
    font-weight: 400;
  }

  .filter-group select {
    width: 190px;
    height: 50px;
    border-radius: 10px;
    border: 1px solid #e1e7f2;
    padding: 0 10px;
    font-size: 16px;
    background: white;
    outline: none;
  }

  .btn-apply {
    margin-left: auto;
    height: 50px;
    padding: 0 20px;
    border-radius: 12px;
    border: 1px solid #d7deea;
    background: white;
    color: #1b2a57;
    font-size: 18px;
    font-weight: 700;
    cursor: pointer;
  }

  /* Table */

  .table-container {
    margin-top: 20px;
    background: white;
    border-radius: 18px;
    overflow: hidden;
    border: 1px solid #edf0f5;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  thead {
    background: #b4c4e6;
  }

  th {
    text-align: left;
    padding: 20px 22px;
    font-size: 13px;
    letter-spacing: 2px;
    color: #98a2b3;
  }

  /* tbody tr {
    border-top: 1px solid #edf0f5;
  } */

  td {
    padding: 30px 26px;
    vertical-align: middle;
  }

  .intern-info {
    display: flex;
    align-items: center;
    gap: 18px;
  }

  .avatar {
    width: 58px;
    height: 58px;
    border-radius: 16px;
    background: #eef2ff;
    color: #2747c7;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 22px;
  }

  .intern-info h3 {
    margin: 0;
    font-size: 15px;
    color: #101828;
  }

  .intern-info p {
    margin-top: 6px;
    color: #7d8796;
    font-size: 10px;
  }

  .school {
    font-size: 15px;
    color: #344054;
    font-weight: 500;
  }

  .period strong {
    display: block;
    font-size: 15px;
    line-height: 1.4;
  }

  .period p {
    margin: 4px 0;
    color: #98a2b3;
  }

  .period span {
    color: #98a2b3;
    font-size: 13px;
    font-weight: 700;
  }

  .mentor {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 15px;
  }

  .mentor-avatar {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: #111827;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 14px;
  }

  .progress-wrapper span {
    font-size: 14px;
    color: #17b38a;
    font-weight: 700;
  }

  .progress-bar {
    margin-top: 10px;
    width: 180px;
    height: 8px;
    border-radius: 999px;
    background: #dbe5ff;
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #089981, #47e1c1);
    border-radius: 999px;
  }

  .status {
    padding: 10px 20px;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1px;
  }

  .active {
    background: #d9fff5;
    color: #09b78b;
  }

  .onboarding {
    background: #e5e9ff;
    color: #4860d8;
  }

  .completed {
    background: #e6ecff;
    color: #4d6ce0;
  }

  /* Footer */

  .table-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24px 26px;
    border-top: 1px solid #edf0f5;
    background: #f7faf9;
  }

  .table-footer p {
    color: #667085;
    font-size: 16px;
  }

  .pagination {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .pagination button {
    width: 42px;
    height: 42px;
    border-radius: 10px;
    border: none;
    background: transparent;
    font-weight: 700;
    cursor: pointer;
    font-size: 16px;
  }

  .active-page {
    background: #173fb9 !important;
    color: white;
  }

  @media (max-width: 1200px) {
    .filters {
      flex-wrap: wrap;
    }

    .search{
      width: 300px;
    }

    .sidebar {
      width: 220px;
    }
  }
</style>