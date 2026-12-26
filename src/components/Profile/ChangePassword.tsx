import {useAppDispatch, useAppSelector} from '../../app/hooks';
import {changePassword} from '../../features/api/accountActions';
import {setSession} from '../../features/slices/userSlice';
import {AccountForm, PasswordField, checkNewPassword} from '../Guest/AccountForm';

export default function ChangePassword({close}: {close: (message?: string) => void}) {
    const dispatch = useAppDispatch();
    const profile = useAppSelector(state => state.user.profile);

    async function save(data: FormData, signal: AbortSignal) {
        const current = String(data.get('current') || '');
        const next = String(data.get('next') || '');
        checkNewPassword(next);
        if (next !== data.get('repeat')) throw new Error('The new passwords do not match.');
        if (next === current) throw new Error('Choose a password different from your current password.');
        const token = await changePassword(profile.login, current, next, signal);
        if (!signal.aborted) {
            dispatch(setSession({profile, token}));
            close('Your password has been changed.');
        }
    }

    return (
        <>
            <h2>Change password</h2>
            <AccountForm onSave={save} onCancel={() => close()} submitLabel="Save password" pendingLabel="Saving…">
                <PasswordField name="current" label="Current password"/>
                <PasswordField name="next" label="New password" isNew showHint/>
                <PasswordField name="repeat" label="Confirm new password" isNew/>
            </AccountForm>
        </>
    );
}
