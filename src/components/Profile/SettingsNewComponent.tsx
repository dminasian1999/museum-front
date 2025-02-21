// SettingsNew.tsx
import {useState} from "react";
import {Button, Card} from "react-bootstrap";
import ChangePassword from "./ChangePassword";
import EditUser from "./EditUser";
import {UpdateMode} from "../../utils/types";

const SettingsNew = () => {
    const [updateMode, setUpdateMode] = useState(UpdateMode.default);

    const close = () => {
        setUpdateMode(UpdateMode.default);
    };

    return (
        <Card className="shadow-sm">
            <Card.Header className="bg-primary text-white">Settings</Card.Header>
            <Card.Body>
                {updateMode === UpdateMode.default ? (
                    <>
                        <Button
                            variant="outline-secondary"
                            onClick={() => setUpdateMode(UpdateMode.editUser)}
                            className="w-100 mb-3"
                        >
                            Edit Account
                        </Button>
                        <Button
                            variant="outline-primary"
                            onClick={() => setUpdateMode(UpdateMode.changePassword)}
                            className="w-100"
                        >
                            Change Password
                        </Button>
                    </>
                ) : (
                    <>
                        {updateMode === UpdateMode.editUser && <EditUser close={close}/>}
                        {updateMode === UpdateMode.changePassword && <ChangePassword close={close}/>}
                    </>
                )}
            </Card.Body>
        </Card>
    );
};

export default SettingsNew;
