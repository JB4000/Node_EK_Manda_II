<script>
    import { onMount } from "svelte";
    import { Router, Route, Link } from "svelte-routing";
    import { Toaster } from "svelte-sonner";

    import AuthCard from "./components/AuthCard/AuthCard.svelte";
    import Dashboard from "./pages/dashboard/Dashboard.svelte";
    import Admin from "./pages/admin/Admin.svelte";
    import ProtectedRoute from "./components/protectedRoute/ProtectedRoute.svelte";

    import { currentUser, authLoading } from "./stores/authStore.js";

    import { fetchGet } from "./util/fetch.js";

    const url = "";

    let authError = $state("");

    onMount(() => {
        restoreSession();
    });

    async function restoreSession() {
        authLoading.set(true);
        authError = "";

        try {
            const result = await fetchGet("/api/auth/me");

            currentUser.set(result.data);
        } catch (error) {
            currentUser.set(null);

            if (error.status !== 401) {
                authError = "Could not verify session. Please try again.";
            }
        } finally {
            authLoading.set(false);
        }
    }
</script>

<Toaster position="top-right" richColors />

<Router {url}>
    <main>
        {#if $authLoading}
            <p>Checking session...</p>
        {:else if authError}
            <p>{authError}</p>
            <button onclick={restoreSession}>Retry</button>
        {:else}
            <nav>
                <Link to="/">Home</Link>

                {#if $currentUser}
                    <Link to="/dashboard">Dashboard</Link>
                {:else}
                    <Link to="/login">Login</Link>
                {/if}
            </nav>

            <Route path="/">
                <h1>Mandatory II</h1>
                <p>Authentication and authorization</p>

                {#if $currentUser}
                    <Link to="/dashboard">Go to dashboard</Link>
                {:else}
                    <Link to="/login">Go to login</Link>
                {/if}
            </Route>

            <Route path="/login">
                {#if $currentUser}
                    <p>You are already logged in.</p>
                    <Link to="/dashboard">Go to dashboard</Link>
                {:else}
                    <AuthCard />
                {/if}
            </Route>

            <Route path="/dashboard">
                <ProtectedRoute>
                    <Dashboard />
                </ProtectedRoute>
            </Route>

            <Route path="/admin">
                <ProtectedRoute requiredRole="admin">
                    <Admin />
                </ProtectedRoute>
            </Route>

            <Route path="*">
                <h1>Page not found</h1>
                <Link to="/">Go home</Link>
            </Route>
        {/if}
    </main>
</Router>

<style>
    nav {
        display: flex;
        gap: 1rem;
        margin-bottom: 2rem;
    }
</style>
