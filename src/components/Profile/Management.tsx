import {useEffect, useId, useRef, useState, type ReactNode} from 'react';
import {AccountForm} from '../Guest/AccountForm';

interface ListProps<T> {
    load: (signal: AbortSignal) => Promise<T[]>;
    name: string;
    children: (rows: T[], refresh: (message: string) => void) => ReactNode;
}

export function ManagedList<T>({load, name, children}: ListProps<T>) {
    const [rows, setRows] = useState<T[]>();
    const [error, setError] = useState('');
    const [status, setStatus] = useState('');
    const [revision, setRevision] = useState(0);

    function refresh(message: string) {
        setRows(undefined);
        setError('');
        setStatus(message);
        setRevision(v => v + 1);
    }

    useEffect(() => {
        const controller = new AbortController();
        load(controller.signal)
            .then(result => {
                if (!controller.signal.aborted) setRows(result);
            })
            .catch(reason => {
                if (!controller.signal.aborted) {
                    setError(reason instanceof Error ? reason.message : `Could not load ${name}.`);
                }
            });
        return () => controller.abort();
    }, [load, name, revision]);

    return (
        <>
            {status && <p role="status">{status}</p>}
            {error ? <div role="alert">
                <p className="account-error">{error}</p>
                <button className="account-button" type="button" onClick={() => refresh('')}>Try again</button>
            </div> : !rows ? <p role="status">Loading {name}…</p>
                : rows.length ? children(rows, refresh) : <p>No {name} found.</p>}
        </>
    );
}

interface ConfirmationProps {
    label: string;
    target: string;
    message: string;
    action: (signal: AbortSignal) => Promise<unknown>;
    onSuccess: () => void;
}

export function ConfirmAction({label, target, message, action, onSuccess}: ConfirmationProps) {
    const description = useId();
    const dialog = useRef<HTMLDialogElement>(null);
    const [open, setOpen] = useState(false);
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        if (open) {
            dialog.current?.showModal();
            // Start on Cancel so a repeated Enter cannot confirm a deletion.
            dialog.current?.querySelector<HTMLButtonElement>('button[type="button"]')?.focus();
        }
    }, [open]);

    async function save(_: FormData, signal: AbortSignal) {
        setBusy(true);
        try {
            await action(signal);
            if (!signal.aborted) {
                dialog.current?.close();
                onSuccess();
            }
        } finally {
            if (!signal.aborted) setBusy(false);
        }
    }

    return (
        <>
            <button className="account-button" type="button" aria-label={`${label} ${target}`}
                    onClick={() => setOpen(true)}>
                {label}
            </button>
            {open && <dialog className="account-dialog" ref={dialog} aria-label={label} aria-describedby={description}
                    onCancel={event => { if (busy) event.preventDefault(); }} onClose={() => setOpen(false)}>
                <AccountForm onSave={save} onCancel={() => dialog.current?.close()}
                                      submitLabel={label} pendingLabel="Saving…">
                    <h3>{label}</h3>
                    <p id={description}>{message}</p>
                </AccountForm>
            </dialog>}
        </>
    );
}
