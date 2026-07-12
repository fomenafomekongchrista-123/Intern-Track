<script>
  import { page } from '$app/stores';
  import {
    LayoutDashboard,
    Users,
    GraduationCap,
    BarChart3,
    Settings,
    FolderOpen
  } from 'lucide-svelte';

  let { role } = $props();

  const links = [
    {
      href: '/dashboard1',
      label: 'Dashboard',
      icon: LayoutDashboard
    },
    {
      href: '/interns',
      label: 'Interns',
      icon: Users,
      hideFor: ['intern']
    },
    {
      href: '/mentors',
      label: 'Mentors',
      icon: GraduationCap,
      hideFor: ['intern']
    },
    {
      href: '/statistics',
      label: 'Statistics',
      icon: BarChart3,
      hideFor: ['intern']
    },
    {
      href: '/settings',
      label: 'Settings',
      icon: Settings
    },
    {
      href: '/intern-space',
      label: 'My Space',
      icon: FolderOpen,
      showFor: ['intern']
    }
  ];

  const visible = links.filter((l) => {
    if (l.hideFor?.includes(role)) return false;
    if (l.showFor && !l.showFor.includes(role)) return false;
    return true;
  });
</script>

<aside>
  <div class="brand">
    <div class="brand-name">InternTrack</div>
    <div class="brand-sub">Management Portal</div>
  </div>

  <nav>
    {#each visible as link(link)}
      <a
        href={link.href}
        class:active={$page.url.pathname.startsWith(link.href)}
      >
        <svelte:component this={link.icon} size={18} class="icon" />
        <span>{link.label}</span>
      </a>
    {/each}
  </nav>

  {#if role === 'admin'}
    <div class="user-badge">
      <div class="badge-avatar">G</div>
      <div>
        <div class="badge-role">Admin Access</div>
        <div class="badge-sub">Global Privileges</div>
      </div>
    </div>
  {/if}
</aside>

<style>
  aside {
    width: 220px;
    background: white;
    border-right: 1px solid #e5e7eb;
    display: flex;
    flex-direction: column;
    padding: 1.5rem 0;
    flex-shrink: 0;
    min-height: 100vh;
  }

  .brand {
    padding: 0 1.25rem 2rem;
  }

  .brand-name {
    font-weight: 800;
    font-size: 1.1rem;
    color: #1e3a8a;
  }

  .brand-sub {
    font-size: 0.7rem;
    color: #9ca3af;
  }

  nav {
    flex: 1;
  }

  a {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1.25rem;
    color: #6b7280;
    font-size: 0.92rem;
    font-weight: 500;
    text-decoration: none;
    transition: all 0.15s;
  }

  a:hover {
    color: #1e3a8a;
    background: #f0f4ff;
  }

  a.active {
    color: #1e3a8a;
    background: #eff6ff;
    font-weight: 700;
  }

  .icon {
    flex-shrink: 0;
  }

  .user-badge {
    margin: 1rem;
    padding: 0.75rem 1rem;
    background: #1e3a8a;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: white;
  }

  .badge-avatar {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
  }

  .badge-role {
    font-weight: 700;
    font-size: 0.82rem;
  }

  .badge-sub {
    font-size: 0.7rem;
    opacity: 0.7;
  }
</style>

<!-- <script>
  import {goto} from '$app/navigation';
  import {

    LayoutDashboard,
    Users,
    GraduationCap,
    BarChart3,
    Settings,
   
  } from 'lucide-svelte';
  const menuItems={
    name:'dashboard',
    path:''
  }
</script>
<nav class="side-bar">
  <h1 class="logo">InternTrack</h1>
  <h2>Management portal</h2>
  <div class="nav-buttons">
    <button class="dashboard active" onclick={()=>goto('/dashboard1')}> 
      <LayoutDashboard size={20} />Dashboard</button>
    <button class="interns " onclick={()=>goto('/Interns')}>
      <Users size={20} />Interns</button>
    <button class="dashboard" onclick={()=>goto('/dashboard')}><GraduationCap size={20} />
      Mentors</button>
    <button class="statistics " onclick={()=>goto('/statistics')}> <BarChart3 size={20} />Statistic</button>
    <button class="settings " onclick={()=>goto('/settings')}> <Settings size={20} />Settings</button>
   
  </div>
</nav>
<style>
     .side-bar {
    width: 260px;
    background: #eef1f7;
    padding: 40px 18px;
    border-right: 1px solid #e2e7f0;
  } 

  .side-bar {
  width: 150px;
  background: #F1F5F9;
  padding: 20px;
  box-shadow: 2px 0 5px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  
 
}
.logo {
  font-size: 24px;
  margin-bottom: 10px;
  color: #333;
}

  .side-bar h2 {
  font-size: 14px;
  color: #1248EE;
  margin-bottom: 30px;
  font-weight: normal;
} 

  .nav-buttons {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.nav-buttons button {
  padding: 12px 16px;
  border: none;
  border-radius: 8px;
  background: #f5f5f500;
  color: #666;
  text-align: left;

  transition: all 0.2s;
} 
  .nav-buttons button {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px;
    border-radius: 14px;
    color: #4d5b75;
    font-weight: 600;
    cursor: pointer;
  }
  
.nav-buttons button:hover {
  background: #e0e0e0;
}

.nav-buttons button.active {
  background: #DBEAFE;
  color: #1248EE;
}

</style> -->
