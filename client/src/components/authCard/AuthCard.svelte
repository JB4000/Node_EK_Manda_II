<script>
    import Login from '../../pages/Login/Login.svelte';
    import Signup from '../../pages/Signup/Signup.svelte';

    let isFlipped = $state(false);

    function showLogin() {
        isFlipped = false;
    }

    function showSignup() {
        isFlipped = true;
    }
</script>

<div class="scene">
    <div class="card" class:flipped={isFlipped}>
        <section class="face front" inert={isFlipped}>
            <Login />

            <p class="switch-text">
                Don't have an account?
                <button class="switch" onclick={showSignup}>
                    Sign up
                </button>
            </p>
        </section>

        <section class="face back" inert={!isFlipped}>
            <Signup onSuccess={showLogin} />

            <p class="switch-text">
                Already have an account?
                <button class="switch" onclick={showLogin}>
                    Login
                </button>
            </p>
        </section>
    </div>
</div>

<style>
    .scene {
        max-width: 400px;
        margin: 0 auto;
        perspective: 1200px;
    }

    .card {
        display: grid;
        transform-style: preserve-3d;
        transition: transform 0.6s ease;
    }

    .flipped {
        transform: rotateY(180deg);
    }

    .face {
        grid-area: 1 / 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 1.5rem;
        background-color: white;
        border: 1px solid #e5e7eb;
        border-radius: 12px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
        backface-visibility: hidden;
    }

    .back {
        transform: rotateY(180deg);
    }

    .switch-text {
        text-align: center;
        margin-bottom: 0;
        font-size: 0.9rem;
    }

    .switch {
        background: none;
        color: #2563eb;
        padding: 0;
    }

    .switch:hover:not(:disabled) {
        background: none;
        text-decoration: underline;
    }

    @media (prefers-reduced-motion: reduce) {
        .card {
            transition: none;
        }
    }
</style>
