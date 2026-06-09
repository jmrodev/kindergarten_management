import React from 'react';

const PermissionToggle = ({ id, checked = false, onChange = () => { }, disabled = false }) => {
    const handleToggleChange = (e) => {
        const newValue = e.target.checked;
        onChange(newValue);
    };

    return (
        <label htmlFor={id} className="permission-toggle">
            <input
                id={id}
                type="checkbox"
                checked={!!checked}
                onChange={handleToggleChange}
                disabled={disabled}
                aria-label="Alternar permiso"
            />
        </label>
    );
};

export default PermissionToggle;
