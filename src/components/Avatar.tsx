import React from 'react';
// import {changeAvatar, changeName} from "../features/slices/userSlice";
import {useAppDispatch, useAppSelector} from "../app/hooks";
import {UserProfile} from "../utils/types";
// import {User} from "../utils/types";

const Avatar = ({size}:{size?:string}) => {
    const {firstName,lastName }=useAppSelector<UserProfile>(state =>state.user.profile )

// const Avatar = ({size}:{size?:string}) => {
    // const {name,avatar} = useAppSelector<User>(state => state.user);
    const dispatch = useAppDispatch();

    return (
        <div>
             <i className="fas fa-user"></i>

            <div className="f">{firstName}</div>
            <div className="l">{lastName}</div>
        </div>
    // <img
    //         onClick={() => {
    //             const url = prompt('Enter new avatar url');
    //             // dispatch(changeAvatar(url));
    //         }}
    //         onContextMenu={(e) => {
    //             e.preventDefault();
    //             const name = prompt('Enter new name');
    //             // dispatch(changeName(name));
    //         }}
    //         className={`user-avatar ${size ?? ''}`}
    //         // src={avatar}
    //         // alt={name}
    //     />
    );
};

export default Avatar;
