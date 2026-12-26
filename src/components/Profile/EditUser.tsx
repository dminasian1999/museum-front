import {useAppDispatch, useAppSelector} from '../../app/hooks';
import {updateUser} from '../../features/api/accountActions';
import {setSession} from '../../features/slices/userSlice';
import {AccountForm, NameFields, readNames} from '../Guest/AccountForm';

export default function EditUser({close}: {close: (message?: string) => void}) {
    const dispatch = useAppDispatch();
    const user = useAppSelector(state => state.user.profile);
    const token = useAppSelector(state => state.token);

    async function save(data: FormData, signal: AbortSignal) {
        const profile = await updateUser(token, readNames(data), signal);
        if (!signal.aborted) {
            dispatch(setSession({profile, token}));
            close('Your profile has been updated.');
        }
    }

    return (
        <>
            <h2>Edit profile</h2>
            <p>Your full name appears on new comments. Existing comments keep the name you used when posting.</p>
            <AccountForm onSave={save} onCancel={() => close()} submitLabel="Save changes" pendingLabel="Saving…">
                <NameFields user={user}/>
            </AccountForm>
        </>
    );
}
