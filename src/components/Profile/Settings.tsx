import {useEffect, useRef, useState} from 'react';
import Info from './Info';
import EditUser from './EditUser';
import ChangePassword from './ChangePassword';

export default function Settings() {
    const [editing, setEditing] = useState<'name' | 'password'>();
    const [message, setMessage] = useState('');
    const panel = useRef<HTMLDivElement>(null);
    const previous = useRef<typeof editing>();

    useEffect(() => {
        if (editing) {
            panel.current?.querySelector('input')?.focus();
        } else if (previous.current) {
            panel.current?.querySelector<HTMLButtonElement>(`[data-edit="${previous.current}"]`)?.focus();
        }
        previous.current = editing;
    }, [editing]);

    function close(status = '') {
        setEditing(undefined);
        setMessage(status);
    }

    return (
        <div ref={panel}>
            {editing === 'name' && <EditUser close={close}/>}
            {editing === 'password' && <ChangePassword close={close}/>}
            {!editing && <>
                <h2>Profile</h2>
                {message && <p role="status">{message}</p>}
                <Info/>
                <div className="account-actions">
                    <button className="account-button primary" type="button" data-edit="name"
                            onClick={() => setEditing('name')}>
                        Edit profile
                    </button>
                    <button className="account-button" type="button" data-edit="password"
                            onClick={() => setEditing('password')}>
                        Change password
                    </button>
                </div>
            </>}
        </div>
    );
}
