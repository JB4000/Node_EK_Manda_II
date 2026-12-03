<script>
    import { navigate, Link } from 'svelte-routing';
    import { toast } from 'svelte-sonner';
    import { currentUser } from '../../stores/authStore.js';
    import { fetchPost } from '../../util/fetch.js';

    let isSubmitting = $state(false);

    async function logout() {
        if (isSubmitting) {
            return;
        }

        isSubmitting = true;

        try {
            await fetchPost('/api/auth/logout', {});

            currentUser.set(null);

            toast.success('Logged out successfully');

            navigate('/login', { replace: true });
        } catch (error) {
            if (error.status === 401) {
                currentUser.set(null);
                navigate('/login', { replace: true });
                return;
            }

            toast.error(error.message);
        } finally {
            isSubmitting = false;
        }
    }
</script>

<h1>Dashboard</h1>

{#if $currentUser}
    <p>Welcome, {$currentUser.email}</p>
    <p>Role: {$currentUser.role}</p>

    {#if $currentUser.role === 'admin'}
        <p><Link to="/admin">Administration</Link></p>
    {/if}

    <button onclick={logout} disabled={isSubmitting}>
        {isSubmitting ? 'Logging out...' : 'Logout'}
    </button>
{/if}
