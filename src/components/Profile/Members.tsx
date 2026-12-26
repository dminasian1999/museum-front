import {useCallback} from 'react';
import {useAppSelector} from '../../app/hooks';
import {changeModerator, fetchAllUsers, removeUser} from '../../features/api/accountActions';
import {roleNames} from './Info';
import {ConfirmAction, ManagedList} from './Management';

export default function Members() {
    const token = useAppSelector(state => state.token);
    const currentLogin = useAppSelector(state => state.user.profile.login);
    const load = useCallback((signal: AbortSignal) => fetchAllUsers(token, signal), [token]);

    return (
        <>
            <h2>Members</h2>
            <ManagedList name="members" load={load}>
                {(members, refresh) => (
                    <ul className="account-list">
                        {members.map(({login, firstName, lastName, roles}) => {
                            const moderator = roles.includes('MODERATOR');
                            return (
                                <li key={login}>
                                    <div>
                                        <strong>{login}</strong>
                                        <p>{firstName} {lastName}</p>
                                        <small>{roleNames(roles)}</small>
                                    </div>
                                    {currentLogin === login ? <span>Your account</span> : (
                                        <div className="account-actions">
                                            <ConfirmAction label={moderator ? 'Remove moderator' : 'Make moderator'}
                                                           target={login}
                                                           message={`${moderator ? 'Remove moderator access for' : 'Grant moderator access to'} ${login}?`}
                                                           action={signal => changeModerator(login, !moderator, token, signal)}
                                                           onSuccess={() => refresh(`Updated roles for ${login}.`)}/>
                                            <ConfirmAction label="Delete member" target={login}
                                                           message={`Permanently delete the account for ${login}?`}
                                                           action={signal => removeUser(login, token, signal)}
                                                           onSuccess={() => refresh(`Deleted the account for ${login}.`)}/>
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                )}
            </ManagedList>
        </>
    );
}
