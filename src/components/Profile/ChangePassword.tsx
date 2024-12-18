import React, {useState} from 'react';
import {Button, TextField} from "@mui/material";
import {useAppDispatch} from "../../app/hooks";
import {changePassword} from "../../features/api/accountActions";

interface Props {
    close: () => void;
}

const ChangePassword = ({ close }: Props) => {
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [repeatPassword, setRepeatPassword] = useState("");
    const dispatch = useAppDispatch();

    const handleClickClear = () => {
        setOldPassword("");
        setNewPassword("");
        setRepeatPassword("");
    };

    const handleClickSave = () => {
        if (newPassword === repeatPassword) {
            dispatch(changePassword({ newPassword, oldPassword }));
        }
        close();
    };

    return (
        <div className="">
            {/*<h3 className="text-primary text-center mb-4">Change Password</h3>*/}

            {/* Old Password Field */}
            <div className="form-group mb-2">
                {/*<h6 className="form-label" >Old Password:</h6>*/}
                <TextField
                    id="oldPassword"
                    onChange={e => setOldPassword(e.target.value.trim())}
                    type="password"
                    value={oldPassword}
                    className="form-control"
                    placeholder="Old password"
                />
            </div>

            {/* New Password Field */}
            <div className="form-group mb-2">
                {/*<h6 className="form-label">New Password:</h6>*/}
                <TextField
                    id="newPassword"
                    onChange={e => setNewPassword(e.target.value.trim())}
                    type="password"
                    value={newPassword}
                    className="form-control"
                    placeholder="New password"
                />
            </div>

            {/* Repeat New Password Field */}
            <div className="form-group mb-3">
                {/*<h6 className="form-label">Repeat New Password:</h6>*/}
                <TextField
                    id="repeatPassword"
                    onChange={e => setRepeatPassword(e.target.value.trim())}
                    type="password"
                    value={repeatPassword}
                    className="form-control"
                    placeholder="Repeat new password"
                />
            </div>

            <div className="text-center d-flex justify-content-around ">
                <Button className="btn btn-outline-secondary" onClick={close}>Cancel</Button>
                <Button className="btn btn-outline-primary " onClick={handleClickSave}>Save</Button>
            </div>
        </div>
    );
};

export default ChangePassword;
