<script lang="ts">
	let email = '';
	let password = '';

	async function handleLogin() {
		try {
			const response = await fetch('http://localhost:3006/login', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ email, password })
			});

			if (!response.ok) {
				const error = await response.text();
				alert('Login failed: ' + error);
				return;
			}

			// Redirect to backend hello route on success
			window.location.href = 'http://localhost:3006/hello';  // change port/path if needed
		} catch (error: any) {
			alert('Network error: ' + error.message);
		}
	}
</script>

<style>
  .login-container {
    max-width: 320px;
    margin: 100px auto;
    padding: 20px;
    border: 1px solid #ccc;
    border-radius: 8px;
    font-family: Arial, sans-serif;
  }

  input {
    width: 100%;
    margin: 10px 0;
    padding: 8px;
    box-sizing: border-box;
  }

  button {
    width: 100%;
    padding: 10px;
    background-color: #1e88e5;
    border: none;
    color: white;
    font-size: 16px;
    cursor: pointer;
    border-radius: 4px;

  }
  
  button:hover {
    background-color: #1565c0;
  }
</style>

<div class="login-container">
  <h2>Login</h2>
  <input type="email" bind:value={email} placeholder="Email" />
  <input type="password" bind:value={password} placeholder="Password" />
  <button on:click={handleLogin}>Login</button>
</div>

