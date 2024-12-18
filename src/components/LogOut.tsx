import React from 'react';

const LogOut = () => {
    return (
        <div className="modal-backdrop">
            <div className="modal">
                <h3>Are you sure you want to log out?</h3>
                {/*<button className="btn btn-secondary" onClick={onClose}>Cancel</button>*/}
                {/*<button className="btn btn-danger" onClick={onConfirm}>Log Out</button>*/}
            </div>
        </div>
    );
};

export default LogOut;
