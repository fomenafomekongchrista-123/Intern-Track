<script>
  import { enhance } from '$app/forms';
  let { data, form } = $props();
  let { user } = data;
  let activeTab = $state('profile');
</script>

<div class="page">
  <div class="page-header">
    <h1>Settings</h1>
    <p>Manage your account preferences and security</p>
  </div>

  <div class="tabs">
    {#each [['profile','Profile'],['password','Password'],['notifications','Notifications']] as [id, label]}
      <button class="tab" class:active={activeTab === id} onclick={() => activeTab = id}>{label}</button>
    {/each}
  </div>

  {#if activeTab === 'profile'}
  <div class="card">
    <h3 class="section-title">Personal Information</h3>
    <p class="section-sub">Update your name and email address</p>
    {#if form?.profileError}  <div class="alert error">{form.profileError}</div>{/if}
    {#if form?.profileSuccess}<div class="alert success">{form.profileSuccess}</div>{/if}
    <form method="POST" action="?/updateProfile" use:enhance>
      <div class="avatar-section">
        <div class="big-avatar">{user.name?.split(' ').map(n=>n[0]).join('') ?? 'U'}</div>
        <div>
          <div class="avatar-name">{user.name}</div>
          <div class="avatar-role">{user.role}</div>
        </div>
      </div>
      <div class="form-grid">
        <div class="field">
          <label for="name">Full Name</label>
          <input id="name" name="name" type="text" value={user.name} required />
        </div>
        <div class="field">
          <label for="email">Email Address</label>
          <input id="email" name="email" type="email" value={user.email} required />
        </div>
        <div class="field">
          <label>Role</label>
          <input type="text" value={user.role} disabled class="disabled" />
        </div>
      </div>
      <button type="submit" class="btn-save">Save Changes</button>
    </form>
  </div>
  <div class="card danger-card">
    <h3 class="section-title danger">Danger Zone</h3>
    <p class="section-sub">Irreversible and destructive actions</p>
    <div class="danger-item">
      <div>
        <div class="danger-label">Delete Account</div>
        <div class="danger-desc">Permanently delete your account and all associated data.</div>
      </div>
      <button class="btn-danger">Delete Account</button>
    </div>
  </div>

  {:else if activeTab === 'password'}
  <div class="card single-card">
    <h3 class="section-title">Change Password</h3>
    <p class="section-sub">Use a strong password with at least 6 characters</p>
    {#if form?.passError}  <div class="alert error">{form.passError}</div>{/if}
    {#if form?.passSuccess}<div class="alert success">{form.passSuccess}</div>{/if}
    <form method="POST" action="?/updatePassword" use:enhance>
      <div class="field">
        <label for="current_password">Current Password</label>
        <input id="current_password" name="current_password" type="password" placeholder="••••••••" required />
      </div>
      <div class="field">
        <label for="new_password">New Password</label>
        <input id="new_password" name="new_password" type="password" placeholder="Min. 6 characters" required />
      </div>
      <div class="field">
        <label for="confirm_password">Confirm New Password</label>
        <input id="confirm_password" name="confirm_password" type="password" placeholder="Repeat new password" required />
      </div>
      <button type="submit" class="btn-save">Update Password</button>
    </form>
  </div>

  {:else}
  <div class="card single-card">
    <h3 class="section-title">Notification Preferences</h3>
    <p class="section-sub">Choose what you want to be notified about</p>
    <div class="notif-list">
      {#each [
        { label:'New intern assigned',   desc:'When a new intern is added to your roster' },
        { label:'Report submitted',      desc:'When an intern submits a report for review' },
        { label:'Upcoming deadlines',    desc:'48 hours before a task deadline' },
        { label:'System announcements',  desc:'Platform updates and maintenance notices' },
      ] as n(n)}
        <div class="notif-row">
          <div>
            <div class="notif-label">{n.label}</div>
            <div class="notif-desc">{n.desc}</div>
          </div>
          <label class="toggle">
            <input type="checkbox" checked />
            <span class="slider"></span>
          </label>
        </div>
      {/each}
    </div>
    <button class="btn-save">Save Preferences</button>
  </div>
  {/if}
</div>

<style>
  .page { max-width: 900px; }
  .page-header { margin-bottom: 1.75rem; }
  h1 { font-size: 1.8rem; font-weight: 800; color: #111827; }
  .page-header p { color: #6b7280; font-size: 0.9rem; margin-top: 0.2rem; }

  .tabs { display: flex; gap: 0.25rem; background: #f3f4f6; border-radius: 10px; padding: 0.3rem; margin-bottom: 1.75rem; width: fit-content; }
  .tab { background: none; border: none; padding: 0.55rem 1.25rem; border-radius: 8px; font-size: 0.88rem; font-weight: 600; cursor: pointer; color: #6b7280; transition: all 0.15s; }
  .tab.active { background: white; color: #111827; box-shadow: 0 1px 4px rgba(0,0,0,0.1); }

  .card { background: white; border-radius: 14px; padding: 1.75rem; border: 1px solid #e5e7eb; margin-bottom: 1rem; }
  .single-card { max-width: 540px; }
  .section-title { font-size: 1rem; font-weight: 700; color: #111827; margin-bottom: 0.2rem; }
  .section-title.danger { color: #dc2626; }
  .section-sub   { font-size: 0.82rem; color: #9ca3af; margin-bottom: 1.5rem; }

  .avatar-section { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.75rem; padding-bottom: 1.5rem; border-bottom: 1px solid #f3f4f6; }
  .big-avatar { width: 64px; height: 64px; border-radius: 14px; background: #1e3a8a; color: white; display: flex; align-items: center; justify-content: center; font-size: 1.25rem; font-weight: 800; flex-shrink: 0; }
  .avatar-name { font-weight: 700; font-size: 1rem; color: #111827; }
  .avatar-role { font-size: 0.8rem; color: #9ca3af; text-transform: capitalize; margin-top: 0.2rem; }

  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.25rem; }
  .field { display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 1rem; }
  label { font-size: 0.85rem; font-weight: 600; color: #374151; }
  input { padding: 0.7rem 0.95rem; border: 1.5px solid #e2e8f0; border-radius: 9px; font-size: 0.92rem; color: #0f172a; background: #f8fafc; transition: border-color 0.2s; width: 100%; }
  input:focus { outline: none; border-color: #1e3a8a; background: white; }
  input.disabled { background: #f9fafb; color: #9ca3af; cursor: not-allowed; }

  .btn-save { background: #1e3a8a; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 9px; font-size: 0.92rem; font-weight: 700; cursor: pointer; }
  .btn-save:hover { background: #1d4ed8; }

  .alert { padding: 0.75rem 1rem; border-radius: 8px; font-size: 0.875rem; margin-bottom: 1.25rem; }
  .alert.error   { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }
  .alert.success { background: #f0fdf4; color: #15803d; border: 1px solid #bbf7d0; }

  .danger-card { border: 1px solid #fecaca; }
  .danger-item  { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
  .danger-label { font-weight: 700; font-size: 0.9rem; color: #dc2626; }
  .danger-desc  { font-size: 0.82rem; color: #9ca3af; margin-top: 0.2rem; }
  .btn-danger { background: white; color: #dc2626; border: 1.5px solid #dc2626; padding: 0.6rem 1.25rem; border-radius: 8px; font-weight: 700; cursor: pointer; white-space: nowrap; }
  .btn-danger:hover { background: #dc2626; color: white; }

  .notif-list { display: flex; flex-direction: column; margin-bottom: 1.5rem; }
  .notif-row  { display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; border-bottom: 1px solid #f3f4f6; }
  .notif-label { font-weight: 600; font-size: 0.9rem; color: #111827; }
  .notif-desc  { font-size: 0.78rem; color: #9ca3af; margin-top: 0.2rem; }

  .toggle { position: relative; display: inline-block; width: 44px; height: 24px; flex-shrink: 0; }
  .toggle input { display: none; }
  .slider { position: absolute; inset: 0; background: #e5e7eb; border-radius: 99px; cursor: pointer; transition: background 0.2s; }
  .slider::before { content: ''; position: absolute; width: 18px; height: 18px; border-radius: 50%; background: white; left: 3px; top: 3px; transition: transform 0.2s; box-shadow: 0 1px 3px rgba(0,0,0,0.2); }
  .toggle input:checked + .slider { background: #1e3a8a; }
  .toggle input:checked + .slider::before { transform: translateX(20px); }
</style>
