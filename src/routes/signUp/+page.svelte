<script>
	import { goto } from '$app/navigation';
	import {
		User,
		Eye,
		EyeOff,
		GraduationCap,
		UserCog,
		ShieldCheck
	} from 'lucide-svelte';

	let username = $state('');
	let email = $state('');
	let fullname = $state('');
	let password = $state('');
	let role = $state('intern');
	let showPass = $state(false);
	let loading = $state(false);
	let error = $state('');

	const roles = [
		{
			value: 'intern',
			label: 'Intern',
			icon: GraduationCap
		},
		{
			value: 'mentor',
			label: 'Mentor',
			icon: UserCog
		},
		{
			value: 'admin',
			label: 'Admin',
			icon: ShieldCheck
		}
	];

	async function handleSignUp(event) {
		event.preventDefault();

		error = '';
		loading = true;

		try {
			const response = await fetch('/api/auth/signup', {
	method: 'POST',
	headers: {
		'Content-Type': 'application/json'
	},
	body: JSON.stringify({
		username,
		fullname,
		email,
		password,
		role
	})
});

			const result = await response.json();

			if (!response.ok) {
				error = result.error || 'Signup failed';
				return;
			}

			goto('/login');
		} catch (err) {
			error = 'Network error. Please try again.';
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

		<button class="login-btn" onclick={() => goto('/login')}>
			Login
		</button>
	</nav>

	<!-- SIGNUP CARD -->
	<div class="signup-wrapper">

		<div class="signup-card">

			<h1>SignUp to InternTrack</h1>

			<p class="subtitle">
				Enter your credentials to create your account
			</p>

			<form onsubmit={handleSignUp}>
			<label for="name">Fullname</label>

				<div class="input-box">
					<input
						type="text"
						placeholder="Enter your name"
						bind:value={fullname}
						required
					/>
					</div>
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
				<label for="name">Email</label>

				<div class="input-box">
					<input
						type="email"
						placeholder="Enter your email"
						bind:value={email}
						required
					/>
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

				<label for="role">Select Role</label>

				<div class="role-buttons">
					{#each roles as r (r.value)}
						{@const IconComponent=r.icon}
						<button
							type="button"
							class:selected={role === r.value}
							onclick={() => role = r.value}
						>
							<IconComponent  size={18} />
							<span>{r.label}</span>
						</button>
					{/each}
				</div>

				{#if error}
					<div class="error">
						{error}
					</div>
				{/if}

				<button
					type="submit"
					class="signup-btn"
					disabled={loading}
				>
					{loading ? 'Creating Account...' : 'SignUp →'}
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
		background: #f2f2f5;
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

	.login-btn {
		background: #0d2ea3;
		color: white;
		border: none;
		padding: 16px 36px;
		border-radius: 20px;
		font-size: 18px;
		cursor: pointer;
	}

	/* CENTER */

	.signup-wrapper {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-top: 30px;
	}

	.signup-card {
		width: 600px;
		background: white;
		padding: 30px;
		border-radius: 22px;
		box-sizing: border-box;
		border: 2px solid rgb(216, 216, 241);
	}

	h1 {
		text-align: center;
		font-size: 20px;
		margin-bottom: 8px;
	}

	.subtitle {
		text-align: center;
		font-size: 18px;
		color: #444;
		margin-bottom: 50px;
	}

	label {
		display: block;
		font-size:15px;
		font-weight: 700;
		margin-bottom: 10px;
		margin-top: 10px;
	}

	.input-box {
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: #d5dbf3;
		padding:15px;
		border-radius: 10px;
	}

	.input-box input {
		border: none;
		background: transparent;
		outline: none;
		width: 100%;
		font-size: 15px;
	}
	.eye {
    cursor: pointer;
    right: 40px;
}

	/* ROLE BUTTONS */

	.role-buttons {
		display: flex;
		gap: 10px;
		margin-top: 15px;
		margin-bottom: 20px;
	}

	.role-buttons button {
		flex: 1;
		padding: 12px;
		border: 1px solid #d9def0;
		background: white;
		border-radius: 12px;
		cursor: pointer;

		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;

		font-weight: 600;
	}

	.role-buttons button.selected {
		background: #1d3fb8;
		color: white;
		border-color: #1d3fb8;
	}

	.error {
		color: red;
		margin-top: 10px;
		font-size: 14px;
	}

	.signup-btn {
		width: 100%;
		margin-top: 25px;
		background: #2646b8;
		color: white;
		border: none;
		height: 60px;
		border-radius: 16px;
		font-size: 20px;
		cursor: pointer;
	}

	.signup-btn:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}



	

	/* FOOTER */

	.footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30px 50px;
		margin-top: 40px;
		border: 1px;
		background:#dee3f8;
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

		.signup-card
		 {
			width: 95%;
		}

		.footer {
			flex-direction: column;
			gap: 15px;
		}

		.nav-links {
			display: none;
		}

		.role-buttons {
			flex-direction: column;
		}
	}
</style>