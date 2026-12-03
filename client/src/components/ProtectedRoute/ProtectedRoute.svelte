<script>
    import { navigate } from 'svelte-routing';
    import {
        currentUser,
        authLoading
    } from '../../stores/authStore.js';

    let { requiredRole = null, children } = $props();

    $effect(() => {
        if ($authLoading) {
            return;
        }

        if (!$currentUser) {
            navigate('/login', { replace: true });
        } else if (
            requiredRole &&
            $currentUser.role !== requiredRole
        ) {
            navigate('/dashboard', { replace: true });
        }
    });
</script>

{#if $authLoading}
    <p>Checking session...</p>
{:else if $currentUser && (!requiredRole || $currentUser.role === requiredRole)}
    {@render children()}
{/if}
