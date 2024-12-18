import React from 'react';
import {Button, TextField} from "@mui/material";
import {useAppSelector} from "../../app/hooks";

const Info = () => {
    const user = useAppSelector(state => state.user.profile);

    return (
        <div className="info-card  rounded-lg shadow-md">
            <h3 className="text-2xl text-gray-700 font-semibold mb-4">User Information</h3>
            <div className="info-list space-y-3">
                <div><strong>First Name:</strong> {user.firstName}</div>
                <div><strong>Last Name:</strong> {user.lastName}</div>
                <div><strong>Username:</strong> {user.login}</div>

                <h4 className="text-lg text-gray-500 mt-4">Roles:</h4>
                <ul className="list-disc list-inside">
                    {user.roles.map((role, index) => (
                        <li key={index} className="text-gray-600">{role}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Info;

