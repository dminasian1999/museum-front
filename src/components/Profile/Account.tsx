import {Link, useSearchParams} from 'react-router-dom';
import {useAppDispatch, useAppSelector} from '../../app/hooks';
import {signOut} from '../../features/slices/userSlice';
import {canManagePosts} from '../Post/postHelpers';
import Settings from './Settings';
import Members from './Members';
import PostTable from './PostTable';
import '../Guest/account.css';

export default function Account() {
    const dispatch = useAppDispatch();
    const roles = useAppSelector(state => state.user.profile.roles);
    const [params] = useSearchParams();
    const sections = [
        {id: 'profile', name: 'Profile', content: <Settings/>},
        ...(canManagePosts(roles) ? [{id: 'posts', name: 'Posts', content: <PostTable/>}] : []),
        ...(roles.includes('ADMINISTRATOR') ? [{id: 'members', name: 'Members', content: <Members/>}] : []),
    ];
    const active = sections.find(section => section.id === params.get('view')) || sections[0];

    return (
        <section className="account-page">
            <div className="account-overview">
                <div className="account-heading">
                    <h1>My account</h1>
                    <button className="account-button" type="button" onClick={() => dispatch(signOut())}>
                        Sign out
                    </button>
                </div>
                {sections.length > 1 && <nav className="account-sections" aria-label="Account sections">
                    {sections.map(({id, name}) => (
                        <Link key={id} to={id === 'profile' ? '/profile' : `/profile?view=${id}`}
                              aria-current={id === active.id ? 'page' : undefined}>{name}</Link>
                    ))}
                </nav>}
                <div className="account-panel">{active.content}</div>
            </div>
        </section>
    );
}
