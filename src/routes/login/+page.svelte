<script>
  import { goto } from '$app/navigation';
  import { User,Eye,EyeOff } from 'lucide-svelte';

  let username = $state('');
  let password = $state('');
  let error = $state('');
  let loading = $state(false);
  let showPass = $state(false);

  async function handleLogin(e) {
    e.preventDefault();
    error = '';
    loading = true;

    try {
      const res = await fetch('/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ username, password })
});

const data = await res.json();

if (!res.ok) {
  error = data.error;
  loading=false;
  return;
}
const currentRole = data.role?.toLowerCase();

switch(currentRole) {

  case 'admin':
    goto('/dashboard1');
    break;

  case 'mentor':
    goto('/mentors');
    break;

  case 'intern':
    goto('/intern-space');
    break;

  default:
    error = "Invalid user role.";
}


    } catch (err) {
      error = 'An unexpected error occurred. Please try again.';
    } finally {
      loading = false;
    }
  }
</script>



<div class="page">

	<!-- NAVBAR -->
	<nav class="navbar">
		<div class="logo">InternTrack</div>

		<ul class="nav-links">
			<li>Features</li>
			<li>Security</li>
			<li>Support</li>
		</ul>

		<button class="signup-btn" onclick={() => goto('/signUp')}>
			SignUp
		</button>
	</nav>

	<!-- SIGNUP CARD -->
	<div class="login-wrapper">

		<div class="login-card">

			<h1>Sign in to InternTrack</h1>

			<p class="subtitle">
				Enter your credentials to sign in to InternTrack
			</p>

			<form onsubmit={handleLogin}>

				<label for="name">Username</label>

				<div class="input-box">
					<input
						type="text"
						placeholder="LEA123"
						bind:value={username}
						required
					/>

					<User size={20} />
				</div>

				<label for="pass">Password</label>

<div class="input-box">

    <input
        id="pass"
        type={showPass ? 'text' : 'password'}
        placeholder="••••••••"
        bind:value={password}
        required
    />



    {#if showPass}
        <EyeOff
            size={20}
            class="eye"
            onmouseenter={() => showPass = true}
            onmouseleave={() => showPass = false}
        />
    {:else}
        <Eye
            size={20}
            class="eye"
            onmouseenter={() => showPass = true}
            onmouseleave={() => showPass = false}
        />
    {/if}

</div>
				

				{#if error}
					<div class="error">
						{error}
					</div>
				{/if}

				<button
					type="submit"
					class="login-btn"
					disabled={loading}
				>
					{loading ? 'Creating Account...' : 'Login →'}
				</button>

			</form>

		</div>


	</div>

	<!-- FOOTER -->
	<footer class="footer">

		<div class="footer-logo">
			InternTrack
		</div>

		<div class="footer-links">
			<span>Privacy Policy</span>
			<span>Terms of Services</span>
			<span>Security Architecture</span>
		</div>

		<div class="footer-copy">
			@ 2026 Intern Track.Secure Enterprise Portal
		</div>

	</footer>

</div>

<style>
	:global(body) {
		margin: 0;
		font-family: Arial, sans-serif;
		background: white;
	}

	.page {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	/* NAVBAR */

	.navbar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 20px 30px;
		background:#dee3f8;
	}

	.logo {
		font-size: 32px;
		font-weight: 500;
		color: #173c9f;
	}

	.nav-links {
		display: flex;
		list-style: none;
		gap: 50px;
		font-size: 20px;
	}

	.signup-btn {
		background: #0d2ea3;
		color: white;
		border: none;
		padding: 16px 36px;
		border-radius: 20px;
		font-size: 18px;
		cursor: pointer;
	}

	/* CENTER */

	.login-wrapper {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-top: 30px;
	}

	.login-card {
		width: 620px;
		background: rgb(251, 251, 252);
		padding: 45px;
		border-radius: 22px;
		box-sizing: border-box;
		border: 2px solid rgb(216, 216, 241);
	}

	h1 {
		text-align: center;
		font-size: 40px;
		margin-bottom: 10px;
	}

	.subtitle {
		text-align: center;
		font-size: 18px;
		color: #444;
		margin-bottom: 50px;
	}

	label {
		display: block;
		font-size: 18px;
		font-weight: 700;
		margin-bottom: 10px;
		margin-top: 20px;
	}

	.input-box {
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: #dee3f8;
		padding: 20px;
		border-radius: 16px;
	}

	.input-box input {
		border: none;
		background: transparent;
		outline: none;
		width: 100%;
		font-size: 18px;
	}

	

	.error {
		color: red;
		margin-top: 10px;
		font-size: 14px;
	}

	.login-btn {
		width: 100%;
		margin-top: 25px;
		background: #2646b8;
		color: white;
		border: none;
		height: 65px;
		border-radius: 16px;
		font-size: 22px;
		cursor: pointer;
	}

	.login-btn:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}

	/* BOTTOM EMPTY BOX */

	

	/* FOOTER */

	.footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30px 50px;
		margin-top: 40px;
		background: #dee3f8;
	}

	.footer-logo {
		font-size: 20px;
		font-weight: bold;
	}

	.footer-links {
		display: flex;
		gap: 40px;
		color: #777;
		font-size: 18px;
	}

	.footer-copy {
		color: #777;
		font-size: 18px;
	}

	@media (max-width: 700px) {

		.login-card {
			width: 95%;
		}

		.footer {
			flex-direction: column;
			gap: 15px;
		}

		.nav-links {
			display: none;
		}

		
	}
</style>