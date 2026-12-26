import {useEffect, useRef, useState, type FormEvent, type ReactNode} from 'react';
import type {UserEditData} from '../../utils/types';
import './account.css';

interface FormProps {
    children: ReactNode;
    submitLabel: string;
    pendingLabel: string;
    onSave: (data: FormData, signal: AbortSignal) => Promise<void>;
    onCancel?: () => void;
}

export function AccountForm({children, submitLabel, pendingLabel, onSave, onCancel}: FormProps) {
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const request = useRef<AbortController>();
    useEffect(() => () => request.current?.abort(), []);

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (request.current) return;
        const controller = new AbortController();
        request.current = controller;
        setError('');
        setBusy(true);
        try {
            await onSave(new FormData(event.currentTarget), controller.signal);
        } catch (reason) {
            if (!controller.signal.aborted) {
                setError(reason instanceof Error ? reason.message : 'Unable to save. Please try again.');
            }
        } finally {
            request.current = undefined;
            if (!controller.signal.aborted) setBusy(false);
        }
    }

    return (
        <form className="account-form" onSubmit={submit} aria-busy={busy}>
            <fieldset disabled={busy}>
                {children}
                {error && <p className="account-error" role="alert">{error}</p>}
                <div className="account-actions">
                    <button className="account-button primary" type="submit">
                        {busy ? pendingLabel : submitLabel}
                    </button>
                    {onCancel && <button className="account-button" type="button" onClick={onCancel}>Cancel</button>}
                </div>
            </fieldset>
        </form>
    );
}

export function NameFields({user}: {user?: UserEditData}) {
    return (
        <div className="account-names">
            <label>First name
                <input name="firstName" autoComplete="given-name" required maxLength={100} defaultValue={user?.firstName}/>
            </label>
            <label>Last name
                <input name="lastName" autoComplete="family-name" required maxLength={100} defaultValue={user?.lastName}/>
            </label>
        </div>
    );
}

export function readNames(data: FormData) {
    const firstName = String(data.get('firstName') || '').trim();
    const lastName = String(data.get('lastName') || '').trim();
    if (!firstName || !lastName) throw new Error('Enter your first and last name.');
    return {firstName, lastName};
}

interface PasswordFieldProps {
    name: string;
    label: string;
    isNew?: boolean;
    showHint?: boolean;
}

export function PasswordField({name, label, isNew, showHint}: PasswordFieldProps) {
    const [visible, setVisible] = useState(false);
    return (
        <div>
            <label htmlFor={name}>{label}</label>
            <div className="account-password">
                <input id={name} name={name} required type={visible ? 'text' : 'password'}
                       autoComplete={isNew ? 'new-password' : 'current-password'}
                       minLength={isNew ? 8 : undefined}
                       aria-describedby={showHint ? `${name}-hint` : undefined}/>
                <button type="button" aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
                        aria-controls={name} onClick={() => setVisible(!visible)}>
                    {visible ? 'Hide' : 'Show'}
                </button>
            </div>
            {showHint && <small id={`${name}-hint`}>Use at least 8 characters.</small>}
        </div>
    );
}

export function checkNewPassword(value: string) {
    if (!value.trim() || value.length < 8) throw new Error('Use at least 8 characters for your password.');
    if (new Blob([value]).size > 72) {
        throw new Error('Your password exceeds 72 bytes. Shorten it or use fewer multi-byte characters.');
    }
}
