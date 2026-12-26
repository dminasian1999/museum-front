import {baseUrl, createToken} from '../../utils/constants';
import {fetchWithTimeout} from './fetchWithTimeout';
import type {UserEditData, UserProfile, UserRegister} from '../../utils/types';

interface RequestOptions {
    method: 'POST' | 'GET' | 'PUT' | 'DELETE';
    signal: AbortSignal;
    token?: string;
    data?: object;
}

function failure(status: number, path: string): string {
    switch (status) {
        case 400: return 'Check the details you entered and try again.';
        case 401:
            if (path === '/password') return 'Your current password is incorrect.';
            return path === '/login' ? 'Incorrect email, username or password.' : 'Please sign out and sign in again.';
        case 403: return 'You do not have permission to do that.';
        case 404: return 'This account could not be found.';
        case 409: return path === '/register'
            ? 'An account already uses this email. Sign in or try a different email.'
            : 'The account has changed. Refresh the list and try again.';
        case 429: return 'Too many requests. Please wait a moment and try again.';
        default: return 'The account service is unavailable. Please try again later.';
    }
}

async function request(path: string, {method, signal, token, data}: RequestOptions): Promise<unknown> {
    try {
        const response = await fetchWithTimeout(`${baseUrl}/account${path}`, {
            method,
            signal,
            credentials: 'omit',
            redirect: 'error',
            cache: 'no-store',
            headers: {
                ...(token && {Authorization: token}),
                ...(data && {'Content-Type': 'application/json'}),
            },
            body: data ? JSON.stringify(data) : undefined,
        });
        if (!response.ok) throw new Error(failure(response.status, path));
        return response.status === 204 ? undefined : await response.json();
    } catch (error) {
        if (error instanceof TypeError) throw new Error('Could not connect. Check your connection and try again.');
        if (error instanceof SyntaxError) throw new Error('Unexpected response from the account service.');
        throw error;
    }
}

function profile(value: unknown): UserProfile {
    const user = value as Partial<UserProfile> | null;
    if (!user || typeof user.login !== 'string' || !user.login
        || !Array.isArray(user.roles) || !user.roles.every(role => typeof role === 'string')) {
        throw new Error('The account service returned an incomplete profile.');
    }
    return {
        login: user.login,
        firstName: typeof user.firstName === 'string' ? user.firstName : '',
        lastName: typeof user.lastName === 'string' ? user.lastName : '',
        roles: user.roles,
    };
}

export async function registerUser(data: UserRegister, signal: AbortSignal) {
    const user = profile(await request('/register', {method: 'POST', data, signal}));
    return {profile: user, token: createToken(user.login, data.password)};
}

export async function fetchUser(login: string, password: string, signal: AbortSignal) {
    const token = createToken(login, password);
    const user = profile(await request('/login', {method: 'POST', token, signal}));
    return {profile: user, token};
}

export async function updateUser(token: string, data: UserEditData, signal: AbortSignal) {
    return profile(await request('/user', {method: 'PUT', token, data, signal}));
}

export async function changePassword(login: string, current: string, newPassword: string, signal: AbortSignal) {
    await request('/password', {
        method: 'PUT', token: createToken(login, current), data: {newPassword}, signal,
    });
    return createToken(login, newPassword);
}

export async function fetchAllUsers(token: string, signal: AbortSignal) {
    const result = await request('/users', {method: 'GET', token, signal});
    if (!Array.isArray(result)) throw new Error('The member list could not be read.');
    return result.map(profile);
}

export function changeModerator(login: string, grant: boolean, token: string, signal: AbortSignal) {
    return request(`/user/${encodeURIComponent(login)}/role/MODERATOR`, {
        method: grant ? 'PUT' : 'DELETE', token, signal,
    });
}

export function removeUser(login: string, token: string, signal: AbortSignal) {
    return request(`/user/${encodeURIComponent(login)}`, {method: 'DELETE', token, signal});
}
