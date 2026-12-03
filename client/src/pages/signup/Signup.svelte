<script>
    import { toast } from 'svelte-sonner';
    import { fetchPost } from '../../util/fetch.js';

    let { onSuccess } = $props();

    let email = $state('');
    let password = $state('');
    let confirmPassword = $state('');
    let isSubmitting = $state(false);

    async function signup(event) {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        isSubmitting = true;

        try {
            await fetchPost('/api/auth/signup', {
                email,
                password
            });

            toast.success('Account created successfully. Please log in.');

            email = '';
            onSuccess();
        } catch (error) {
            toast.error(error.message);
        } finally {
            password = '';
            confirmPassword = '';
            isSubmitting = false;
        }
    }
</script>

<h1>Create account</h1>

<form onsubmit={signup}>
    <label for="signup-email">Email</label>
    <input
        id="signup-email"
        type="email"
        bind:value={email}
        autocomplete="email"
        required
    />

    <label for="signup-password">Password</label>
    <input
        id="signup-password"
        type="password"
        bind:value={password}
        autocomplete="new-password"
        minlength="8"
        required
    />

    <label for="confirm-password">Confirm password</label>
    <input
        id="confirm-password"
        type="password"
        bind:value={confirmPassword}
        autocomplete="new-password"
        required
    />

    <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creating account...' : 'Sign up'}
    </button>
</form>

<style>
    form {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
    }
</style>
