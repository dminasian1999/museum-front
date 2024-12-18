import React, { useState } from 'react';
import { Button } from 'react-bootstrap';
import EditUser from "./EditUser";
import ChangePassword from "./ChangePassword";
import {UpdateMode} from "../../utils/types";

const Settings = () => {
    const [updateMode, setUpdateMode] = useState(UpdateMode.default);

    const close = () => {
        setUpdateMode(UpdateMode.default);
    };

    return (
        <div className="settings-container p-4">
            <h3 className="text-primary mb-4">Settings</h3>

            {updateMode === UpdateMode.default ? (
                <>
                    <Button variant="outline-secondary" onClick={() => setUpdateMode(UpdateMode.editUser)} className="w-100 mb-3">
                        Edit Profile
                    </Button>
                    {/*<Button variant="outline-secondary" onClick={() => setUpdateMode(UpdateMode.editAddress)} className="w-100 mb-3">*/}
                    {/*    Edit Address*/}
                    {/*</Button>*/}
                    <Button variant="outline-primary" onClick={() => setUpdateMode(UpdateMode.changePassword)} className="w-100">
                        Change Password
                    </Button>
                </>
            ) : (
                <>
                    {updateMode === UpdateMode.editUser && <EditUser close={close} />}
                    {updateMode === UpdateMode.changePassword && <ChangePassword close={close} />}
                </>
            )}
        </div>
    );
};

export default Settings;
