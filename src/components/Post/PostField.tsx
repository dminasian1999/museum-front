import React, {useContext} from "react";
import {MuzContext} from "../../utils/context";

interface PostFieldProps {
    label: string;
    value: string | string[];
    onChange: (key: string, newValue: any) => void;
    options?: string[];
    textarea?: boolean;
    placeholder?: string;
    helpText?: string;
    error?: string; // Real-time validation error
}

/**
 * A single field that can be:
 * - Input
 * - Textarea
 * - Select
 * Displays optional helpText and an error message if provided.
 */
const PostField: React.FC<PostFieldProps> = ({
                                                 label,
                                                 value,
                                                 onChange,
                                                 options,
                                                 textarea = false,
                                                 placeholder = "",
                                                 helpText = "",
                                                 error,
                                             }) => {
    const {isEditing} = useContext(MuzContext);

    return (
        <div className="mb-3">
            <label className="form-label fw-bold">{label}</label>
            {isEditing ? (
                options ? (
                    <select
                        className={`form-select ${error ? "is-invalid" : ""}`}
                        value={value as string}
                        onChange={(e) => onChange(label, e.target.value)}
                    >
                        {options.map((option, idx) => (
                            <option key={idx} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                ) : textarea ? (
                    <textarea
                        className={`form-control ${error ? "is-invalid" : ""}`}
                        rows={5}
                        value={value as string}
                        placeholder={placeholder}
                        onChange={(e) => onChange(label, e.target.value)}
                    />
                ) : (
                    <input
                        type="text"
                        className={`form-control ${error ? "is-invalid" : ""}`}
                        value={value as string}
                        placeholder={placeholder}
                        onChange={(e) => onChange(label, e.target.value)}
                    />
                )
            ) : (
                <div className="p-2 border rounded bg-light">
                    {Array.isArray(value) ? value.join(", ") : value || "—"}
                </div>
            )}

            {/* Help Text */}
            {helpText && <small className="text-muted d-block mt-1">{helpText}</small>}

            {/* Inline Error */}
            {error && <div className="invalid-feedback d-block">{error}</div>}
        </div>
    );
};

export default PostField;
