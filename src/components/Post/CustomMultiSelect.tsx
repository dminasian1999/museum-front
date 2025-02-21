import React, {useEffect, useRef, useState} from "react";

interface CustomMultiSelectProps {
    value: string[];
    onChange: (selected: string[]) => void;
    options: string[];
}

/**
 * A multi-select with:
 * - Tag-like chips for selected items (with a small remove button)
 * - Searchable dropdown
 * - Keyboard & mouse support
 */
const CustomMultiSelect: React.FC<CustomMultiSelectProps> = ({
                                                                 value,
                                                                 onChange,
                                                                 options,
                                                             }) => {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Close dropdown when clicking outside of the component
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const toggleOption = (option: string) => {
        if (value.includes(option)) {
            onChange(value.filter((item) => item !== option));
        } else {
            onChange([...value, option]);
        }
    };

    // Filter options based on search term
    const filteredOptions = options.filter((option) =>
        option.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="position-relative" ref={dropdownRef}>
            {/* Display selected items as tag badges */}
            <div
                className="form-control d-flex flex-wrap align-items-center gap-2"
                style={{cursor: "pointer", minHeight: "50px", padding: "0.5rem"}}
                onClick={() => {
                    setOpen(true);
                    inputRef.current?.focus();
                }}
            >
                {value.length > 0 ? (
                    value.map((val, idx) => (
                        <span
                            key={idx}
                            className="badge bg-info text-dark d-flex align-items-center p-2"
                            style={{borderRadius: "12px"}}
                        >
              {val}
                            <button
                                type="button"
                                className="btn-close ms-2"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleOption(val);
                                }}
                                style={{fontSize: "10px"}}
                            />
            </span>
                    ))
                ) : (
                    <span className="text-muted">Select materials...</span>
                )}
            </div>

            {/* Dropdown with search & checkboxes */}
            {open && (
                <div
                    className="dropdown-menu show w-100 p-2 shadow"
                    style={{
                        maxHeight: "250px",
                        overflowY: "auto",
                        zIndex: 9999,
                    }}
                >
                    <input
                        ref={inputRef}
                        type="text"
                        className="form-control mb-2"
                        placeholder="Search materials..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    {filteredOptions.length === 0 && (
                        <div className="text-muted px-2">No results found.</div>
                    )}
                    {filteredOptions.map((option) => (
                        <div
                            key={option}
                            className="dropdown-item d-flex align-items-center"
                            style={{cursor: "pointer"}}
                            onClick={() => toggleOption(option)}
                        >
                            <input
                                type="checkbox"
                                checked={value.includes(option)}
                                readOnly
                                style={{marginRight: "8px"}}
                            />
                            {option}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CustomMultiSelect;
