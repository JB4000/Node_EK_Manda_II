import { get } from 'svelte/store';
import { BASE_URL } from '../stores/environmentVariablesStore.js';

async function handleResponse(response) {
    let result;

    try {
        result = await response.json();
    } catch {
        const error = new Error('Unexpected response from server');
        error.status = response.status;

        throw error;
    }

    if (!response.ok) {
        const error = new Error(result?.errorMessage || 'Request failed');
        error.status = response.status;

        throw error;
    }

    return result;
}

export async function fetchGet(endpoint) {
    const response = await fetch(get(BASE_URL) + endpoint, {
        credentials: 'include'
    });

    return await handleResponse(response);
}

export async function fetchPost(endpoint, body) {
    const response = await fetch(get(BASE_URL) + endpoint, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    return await handleResponse(response);
}
