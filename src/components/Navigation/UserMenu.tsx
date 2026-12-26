import {useEffect, useRef, useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {Link, useLocation} from 'react-router-dom';
import {useAppDispatch, useAppSelector} from '../../app/hooks';
import {signOut} from '../../features/slices/userSlice';
import '../Guest/account.css';

export default function UserMenu() {
    const [open, setOpen] = useState(false);
    const menu = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const dispatch = useAppDispatch();
    const token = useAppSelector(state => state.token);
    const {pathname} = useLocation();

    useEffect(() => setOpen(false), [pathname, token]);
    useEffect(() => {
        if (!open) return;
        function closeOutside(event: PointerEvent | FocusEvent) {
            if (!menu.current?.contains(event.target as Node)) setOpen(false);
        }
        function escape(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setOpen(false);
                trigger.current?.focus();
            }
        }
        document.addEventListener('pointerdown', closeOutside);
        document.addEventListener('focusin', closeOutside);
        document.addEventListener('keydown', escape);
        return () => {
            document.removeEventListener('pointerdown', closeOutside);
            document.removeEventListener('focusin', closeOutside);
            document.removeEventListener('keydown', escape);
        };
    }, [open]);

    if (!token) return <Link className="account-link" to="/login">Sign in</Link>;
    return (
        <div className="account-menu" ref={menu}>
            <button ref={trigger} type="button" className="account-link" aria-expanded={open}
                    onClick={() => setOpen(!open)}>
                Account <ChevronDown aria-hidden="true" size={16}/>
            </button>
            {open && <div className="account-dropdown">
                <Link to="/profile" onClick={() => setOpen(false)}>My account</Link>
                <button type="button" onClick={() => dispatch(signOut())}>Sign out</button>
            </div>}
        </div>
    );
}
