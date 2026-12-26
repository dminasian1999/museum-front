import {Link, useLocation} from 'react-router-dom';
import {useAppDispatch} from '../../app/hooks';
import {registerUser, fetchUser} from '../../features/api/accountActions';
import {setSession} from '../../features/slices/userSlice';
import {bookArt} from '../../utils/constants';
import {AccountForm, NameFields, PasswordField, checkNewPassword, readNames} from './AccountForm';

export default function AuthPage({register = false}: {register?: boolean}) {
    const dispatch = useAppDispatch();
    const {state} = useLocation();

    async function submit(data: FormData, signal: AbortSignal) {
        const login = String(data.get('login') || '').trim();
        const password = String(data.get('password') || '');
        if (!login || login.includes(':')) throw new Error('Enter a valid email or username.');
        if (register) {
            if (!/^[^/@:;\\]+@[^@]+\.[^@]+$/.test(login)) throw new Error('Enter a valid email address.');
            checkNewPassword(password);
        }
        const session = register
            ? await registerUser({...readNames(data), login, password}, signal)
            : await fetchUser(login, password, signal);
        if (!signal.aborted) dispatch(setSession(session));
    }

    return (
        <section className="account-page">
            <div className="account-auth">
                <div className="account-art" aria-hidden="true" style={{backgroundImage: `url(${bookArt})`}}/>
                <div className="account-panel">
                    <h1>{register ? 'Create an account' : 'Sign in'}</h1>
                    <p>{register ? 'Your first and last name will appear publicly with your comments.' : 'Manage your profile and comment on museum posts.'}</p>
                    <AccountForm onSave={submit} submitLabel={register ? 'Create account' : 'Sign in'}
                                 pendingLabel={register ? 'Creating account…' : 'Signing in…'}>
                        {register && <NameFields/>}
                        <label>{register ? 'Email address' : 'Email or username'}
                            <input name="login" type={register ? 'email' : 'text'} autoComplete="username"
                                   required autoCapitalize="none" spellCheck={false} maxLength={254}/>
                        </label>
                        <PasswordField name="password" label="Password" isNew={register} showHint={register}/>
                    </AccountForm>
                    <p>{register ? 'Already have an account?' : 'New to the museum?'}{' '}
                        <Link to={register ? '/login' : '/register'} state={state}>
                            {register ? 'Sign in' : 'Create an account'}
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
}
