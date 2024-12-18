import { TextField } from "@mui/material";
import React, {useContext} from "react";
import {MuzContext} from "../../utils/context";

interface PostFieldProps {
    keyName: string;
    value: string;
    isEditing: boolean;
    onChange: (keyName: string, newValue: string) => void;
}

const PostField = ({
                       keyName,
                       value,
                       onChange,
                       options,
                       textarea = false,
                        date
                   }: {
    keyName: string;
    value: string | string[];
    onChange: (key: string, value: any) => void;
    options?: string[];
    textarea?: boolean;
    date?: boolean;
}) => {
    const {isEditing, setIsEditing} = useContext(MuzContext);

    return (
        <div className="row mb-3">
            <div className="col-md-5 fw-bold">{keyName}:</div>
            <div className="col-md-7">
                {isEditing ? (
                    options ? (
                        <select
                            className="form-select bg-transparent border-secondary rounded-1"
                            value={value}
                            onChange={(e) => onChange(keyName, e.target.value)}
                        >
                            {options.map((option, idx) => (
                                <option key={idx} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    ) : textarea ? (
                        <textarea
                            className="form-control bg-transparent border-secondary rounded-1"
                            value={value as string}
                            onChange={(e) => onChange(keyName, e.target.value)}
                            rows={4}
                        />
                    ) : (

                        <input
                            type="text"
                            className="form-control bg-transparent border-secondary rounded-1"
                            value={value as string}
                            onChange={(e) => onChange(keyName, e.target.value)}
                        />
                    )
                ) : (
                    <div>{Array.isArray(value) ? value.join(', ') : value}</div>
                )}
            </div>
        </div>
    );
};



export default PostField;



