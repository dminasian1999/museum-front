import {act, cleanup, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {Provider} from 'react-redux';
import {MemoryRouter} from 'react-router-dom';
import {afterEach, expect, test, vi} from 'vitest';
import {store} from '../../app/store';
import {setSession, signOut} from '../../features/slices/userSlice';
import {createToken} from '../../utils/constants';
import {changeModerator} from '../../features/api/accountActions';
import Account from '../Profile/Account';
import Login from './Login';
import Register from './Register';

const profile = {login: 'visitor@example.org', firstName: 'Ada', lastName: 'Miller', roles: ['USER']};
const password = ' test pass ';
const token = createToken(profile.login, password);

function show(page: React.ReactNode, path = '/', fetchMock = vi.fn()) {
    vi.stubGlobal('fetch', fetchMock);
    render(<Provider store={store}>
        <MemoryRouter initialEntries={[path]}>
            {page}
        </MemoryRouter>
    </Provider>);
    return fetchMock;
}

function enter(label: string, value: string) {
    fireEvent.change(screen.getByLabelText(label), {target: {value}});
}

function click(name: string) {
    fireEvent.click(screen.getByText(name, {selector: 'button'}));
}

afterEach(() => {
    cleanup();
    store.dispatch(signOut());
    vi.unstubAllGlobals();
});

test('failed sign-in stays editable, retries preserve password spaces and do not persist credentials', async () => {
    const fetchMock = show(<Login/>);
    fetchMock.mockResolvedValueOnce(new Response(null, {status: 401})).mockResolvedValueOnce(Response.json(profile));
    enter('Email or username', profile.login);
    enter('Password', password);
    click('Sign in');
    expect(await screen.findByRole('alert')).toHaveTextContent('Incorrect email, username or password');
    expect(store.getState().token).toBe('');
    click('Sign in');
    await waitFor(() => expect(store.getState().token).toBe(token));
    expect(fetchMock).toHaveBeenCalledWith(expect.stringMatching(/\/museum\/account\/login$/), expect.objectContaining({
        headers: {Authorization: token}, method: 'POST',
    }));
    expect(localStorage.getItem('state')).toBeNull();
    expect(sessionStorage.getItem('state')).toBeNull();
});

test('a pending sign-in cannot be resubmitted or restore credentials after leaving the page', async () => {
    const fetchMock = show(<Login/>);
    let resolve!: (response: Response) => void;
    fetchMock.mockReturnValue(new Promise<Response>(done => { resolve = done; }));
    enter('Email or username', profile.login);
    enter('Password', password);
    click('Sign in');
    expect(screen.getByText('Signing in…')).toBeDisabled();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    cleanup();
    expect(fetchMock.mock.calls[0][1].signal.aborted).toBe(true);
    await act(async () => resolve(Response.json(profile)));
    expect(store.getState().token).toBe('');
});

test('duplicate registration leaves names and a useful error on the form', async () => {
    const fetchMock = show(<Register/>);
    fetchMock.mockResolvedValue(new Response(null, {status: 409}));
    enter('First name', 'Ada Maria');
    enter('Last name', profile.lastName);
    enter('Email address', profile.login);
    enter('Password', password);
    click('Create account');
    expect(await screen.findByRole('alert')).toHaveTextContent(/already uses this email/);
    expect(screen.getByLabelText('First name')).toHaveValue('Ada Maria');
    expect(store.getState().token).toBe('');
});

test('regular accounts open profile even with a stale members link, and failed edits can be retried', async () => {
    store.dispatch(setSession({profile, token}));
    const fetchMock = show(<Account/>, '/profile?view=members');
    expect(screen.getByText(profile.login)).toBeVisible();
    expect(fetchMock).not.toHaveBeenCalled();
    click('Edit profile');
    expect(screen.getByLabelText('First name')).toHaveFocus();
    expect(screen.getByLabelText('First name')).toHaveValue(profile.firstName);
    enter('First name', 'Ada Maria');
    fetchMock.mockResolvedValueOnce(new Response(null, {status: 400}))
        .mockResolvedValueOnce(Response.json({...profile, firstName: 'Ada Maria'}));
    click('Save changes');
    expect(await screen.findByRole('alert')).toHaveTextContent('Check the details');
    expect(store.getState().user.profile.firstName).toBe(profile.firstName);
    click('Save changes');
    expect(await screen.findByRole('status')).toHaveTextContent('updated');
    expect(screen.getByText('Ada Maria Miller')).toBeVisible();
    expect(screen.getByRole('button', {name: 'Edit profile'})).toHaveFocus();
    click('Sign out');
    expect(store.getState().user.profile.login).toBe('');
    expect(store.getState().token).toBe('');
});

test('password mismatches do not submit, failed changes preserve the token, and success rotates it', async () => {
    store.dispatch(setSession({profile, token}));
    const fetchMock = show(<Account/>);
    const next = 'նոր գաղտնաբառ';
    click('Change password');
    enter('Current password', password);
    enter('New password', next);
    enter('Confirm new password', 'mismatch');
    click('Save password');
    expect(await screen.findByRole('alert')).toHaveTextContent('do not match');
    expect(fetchMock).not.toHaveBeenCalled();
    enter('Confirm new password', next);
    fetchMock.mockResolvedValueOnce(new Response(null, {status: 401}))
        .mockResolvedValueOnce(new Response(null, {status: 204}));
    click('Save password');
    expect(await screen.findByRole('alert')).toHaveTextContent('current password is incorrect');
    expect(store.getState().token).toBe(token);
    click('Save password');
    expect(await screen.findByRole('status')).toHaveTextContent('changed');
    expect(fetchMock).toHaveBeenCalledWith(expect.stringMatching(/\/account\/password$/), expect.objectContaining({
        method: 'PUT', headers: {Authorization: token, 'Content-Type': 'application/json'},
        body: JSON.stringify({newPassword: next}),
    }));
    expect(store.getState().token).toBe(createToken(profile.login, next));
});

test('members require authenticated requests and role failures are surfaced', async () => {
    store.dispatch(setSession({profile: {...profile, roles: ['ADMINISTRATOR']}, token}));
    const fetchMock = vi.fn().mockResolvedValueOnce(Response.json([profile]))
        .mockResolvedValueOnce(new Response(null, {status: 403}));
    show(<Account/>, '/profile?view=members', fetchMock);
    expect(await screen.findByText(profile.login)).toBeVisible();
    expect(fetchMock).toHaveBeenCalledWith(expect.stringMatching(/\/account\/users$/), expect.objectContaining({
        headers: {Authorization: token},
    }));
    await expect(changeModerator('visitor+other@example.org', true, token, new AbortController().signal))
        .rejects.toThrow(/permission/);
    expect(fetchMock).toHaveBeenCalledWith(expect.stringMatching(/visitor%2Bother%40example.org\/role\/MODERATOR$/),
        expect.objectContaining({method: 'PUT', headers: {Authorization: token}}));
});
