import {Link} from 'react-router-dom';
import {useAppSelector} from '../../app/hooks';
import {deletePost, fetchPosts} from '../../features/api/postActions';
import {formatDate} from '../Post/postHelpers';
import {ConfirmAction, ManagedList} from './Management';

export default function PostTable() {
    const token = useAppSelector(state => state.token);
    return (
        <>
            <div className="account-heading">
                <h2>Posts</h2>
                <Link className="account-button primary" to="/post/edit">Add post</Link>
            </div>
            <ManagedList name="posts" load={fetchPosts}>
                {(posts, refresh) => (
                    <ul className="account-list">
                        {posts.map(({id, title, category, dateCreated}) => (
                            <li key={id}>
                                <div>
                                    <Link to={`/post/${encodeURIComponent(id)}`}>{title}</Link>
                                    <p>{category}</p>
                                    {dateCreated && <small>{formatDate(dateCreated)}</small>}
                                </div>
                                <div className="account-actions">
                                    <Link className="account-button" aria-label={`Edit ${title}`}
                                          to={`/post/edit/${encodeURIComponent(id)}`}>Edit</Link>
                                    <ConfirmAction label="Delete post" target={title}
                                                   message={`Permanently delete “${title}” and its comments?`}
                                                   action={() => deletePost(id, token)}
                                                   onSuccess={() => refresh(`Deleted “${title}”.`)}/>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </ManagedList>
        </>
    );
}
