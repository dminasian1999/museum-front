import React from 'react';
import Info from "./Info";
import Settings from "./Settings";
import PostTable from "./PostTable";
import Members from "./Members";
import {useAppSelector} from "../../app/hooks";

const Profile = () => {
    const user = useAppSelector(state => state.user.profile);



    return (
        <div className="profile-page-container p-5 bg-light" style={{minHeight: '100vh', background: '#f5f7fa'}}>
            <h2 className="profile-welcome text-center text-primary mb-4" style={{fontSize: '2rem'}}>
                Welcome, {user.firstName}
            </h2>

            <div className="profile-row row">
                <div className="info-section col-md-7 bg-white p-4 shadow-lg rounded-4">
                    <Info/>
                </div>
                <div className="settings-section offset-md-1 col-md-4 bg-white p-4 shadow-lg rounded-4">
                    <Settings/>
                </div>
            </div>


            {user.roles.includes("MODERATOR") && <PostTable/>}
            {user.roles.includes("ADMINISTRATOR") && <Members/>}
        </div>
    );
};

export default Profile;
