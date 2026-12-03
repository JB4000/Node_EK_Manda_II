<script>
    import { onMount } from 'svelte';
    import { Link, navigate } from 'svelte-routing';
    import { toast } from 'svelte-sonner';
    import { fetchGet } from '../../util/fetch.js';
    import { currentUser } from '../../stores/authStore.js';

    let message = $state('');
    let isLoading = $state(true);

    onMount(() => {
        loadAdminPage();
    });

    async function loadAdminPage() {
        try {
            const result = await fetchGet('/api/auth/admin');

            message = result.data.message;
        } catch (error) {
            toast.error(error.message);

            if (error.status === 401) {
                currentUser.set(null);
                navigate('/login', { replace: true });
            } else if (error.status === 403) {
                navigate('/dashboard', { replace: true });
            }
        } finally {
            isLoading = false;
        }
    }
</script>

<h1>Administration</h1>

{#if isLoading}
    <p>Loading...</p>
{:else if message}
    <p>{message}</p>
{:else}
    <p>Unable to load administration data.</p>
{/if}

<Link to="/dashboard">Back to dashboard</Link>
