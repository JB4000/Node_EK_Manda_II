<script>
    import { navigate } from 'svelte-routing';
    import { toast } from 'svelte-sonner';
    import { fetchPost } from '../../util/fetch.js';
    import { currentUser } from '../../stores/authStore.js';

    let email = $state('');
    let password = $state('');
    let isSubmitting = $state(false);

    async function login(event) {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        isSubmitting = true;

        try {
            const result = await fetchPost('/api/auth/login', {
                email,
                password
            });

            currentUser.set(result.data);

            toast.success('Logged in successfully');

            navigate('/dashboard');
        } catch (error) {
            toast.error(error.message);
        } finally {
            password = '';
            isSubmitting = false;
        }
    }
</script>

<h1>Welcome back</h1>

<form onsubmit={login}>
    <label for="login-email">Email</label>
    <input
        id="login-email"
        type="email"
        bind:value={email}
        autocomplete="email"
        required
    />

    <label for="login-password">Password</label>
    <input
        id="login-password"
        type="password"
        bind:value={password}
        autocomplete="current-password"
        required
    />

    <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Logging in...' : 'Login'}
    </button>
</form>

<style>
    form {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
    }
</style>
