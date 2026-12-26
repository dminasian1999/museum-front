import {useAppSelector} from '../../app/hooks';

export function roleNames(roles: string[]) {
    return roles.map(role => role.charAt(0) + role.slice(1).toLowerCase()).join(', ');
}

export default function Info() {
    const user = useAppSelector(state => state.user.profile);
    return (
        <dl className="account-info">
            <dt>Name</dt>
            <dd>{[user.firstName, user.lastName].filter(Boolean).join(' ') || 'Not set'}</dd>
            <dt>{user.login.includes('@') ? 'Email address' : 'Username'}</dt>
            <dd>{user.login}</dd>
            <dt>Roles</dt>
            <dd>{roleNames(user.roles)}</dd>
        </dl>
    );
}
