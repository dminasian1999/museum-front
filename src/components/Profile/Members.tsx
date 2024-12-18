import React, {useContext, useEffect, useState} from 'react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faMinus, faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';
import {Modal} from 'react-bootstrap';
import {useAppDispatch, useAppSelector} from "../../app/hooks";
import {MuzContext} from "../../utils/context";
import {addRole, fetchAllUsers, removeRole, removeUser} from "../../features/api/accountActions";

const Members = () => {
    const { members, setMembers } = useContext(MuzContext);
    const [showModal, setShowModal] = useState(false);
    const [modalAction, setModalAction] = useState<(() => void) | null>(null);
    const [modalMessage, setModalMessage] = useState("");
    const token = useAppSelector(state => state.token);
    const dispatch = useAppDispatch();

    useEffect(() => {
        fetchAllUsers().then(setMembers).catch(console.error);
    }, [members]);

    const handleActionWithConfirmation = (action: () => void, message: string) => {
        setModalAction(() => action);
        setModalMessage(message);
        setShowModal(true);
    };

    const confirmAction = async () => {
        if (modalAction) {
            await modalAction();
            setShowModal(false);
        }
    };

    const handleAddRole = (login: string) =>
        handleActionWithConfirmation(
            async () => {
                await dispatch(addRole(login));
            },
            "Are you sure you want to add a role to this user?"
        );

    const handleRemoveRole = (login: string) =>
        handleActionWithConfirmation(
            async () => {
                await dispatch(removeRole(login));
            },
            "Are you sure you want to remove a role from this user?"
        );

    const handleDeleteUser = (login: string) =>
        handleActionWithConfirmation(
            async () => {
                await dispatch(removeUser(login));
            },
            "Are you sure you want to delete this user?"
        );

    return (
        <div className="p-3 mt-4 bg-light rounded shadow-lg">
            <h3 className="text-center text-primary">Members</h3>

            <div className="table-responsive">
                <table className="table table-hover table-bordered">
                    <thead className="thead-light">
                    <tr>
                        <th>Email</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Roles</th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {members.map((m) => (
                        <tr key={m.login}>
                            <td>{m.login}</td>
                            <td>{m.firstName}</td>
                            <td>{m.lastName}</td>
                            <td>{[...m.roles].sort((a, b) => a.localeCompare(b)).join(', ')}</td>
                            <td className="d-flex justify-content-center">
                                {/* Add Role */}
                                <button
                                    className="btn btn-outline-primary btn-sm me-2"
                                    onClick={() => handleAddRole(m.login)}
                                    title="Add Role"
                                >
                                    <div className={"fa fa-plus"}></div>
                                    {/*<FontAwesomeIcon icon={faPlus} />*/}
                                </button>

                                {/* Remove Role */}
                                <button
                                    className="btn btn-outline-warning btn-sm me-2"
                                    onClick={() => handleRemoveRole(m.login)}
                                    title="Remove Role"
                                >
                                    <div className={"fa fa-minus"}></div>

                                    {/*<FontAwesomeIcon icon={faMinus} />*/}
                                </button>

                                {/* Delete User */}
                                <button
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => handleDeleteUser(m.login)}
                                    title="Delete User"
                                >
                                    <div className={"fa fa-trash"}></div>

                                    {/*<FontAwesomeIcon icon={faTrash} />*/}
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {/* Confirmation Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Confirm Action</Modal.Title>
                </Modal.Header>
                <Modal.Body>{modalMessage}</Modal.Body>
                <Modal.Footer>
                    <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                        Cancel
                    </button>
                    <button className="btn btn-primary" onClick={confirmAction}>
                        Confirm
                    </button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default Members;
