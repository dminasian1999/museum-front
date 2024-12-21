import React from 'react';
import { Modal, Box, Typography, Button } from '@mui/material';
import {deleteUser} from "../features/slices/userSlice";
import {deleteToken} from "../features/slices/tokenSlice";
import { useAppDispatch } from '../app/hooks';

interface MuT {
    isOpen: boolean;
    title?: string;
    message?: any;
    onConfirm?: () => void;
    onCancel?: () => void;
}

const MuiModal = ({ isOpen, title, message, onConfirm, onCancel }:MuT) => {
    const dispatch=useAppDispatch();

    return (
        <Modal
            open={isOpen}
            onClose={onCancel}
            aria-labelledby="modal-title"
            aria-describedby="modal-message"
        >
            <Box
                sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    bgcolor: 'background.paper',
                    boxShadow: 24,
                    p: 4,
                    borderRadius: 2,
                    textAlign: 'center',
                }}
            >
                <Typography id="modal-title" variant="h6" component="h2">
                    {title}
                </Typography>
                <Typography id="modal-message" sx={{ mt: 2 }}>
                    {message}
                </Typography>
                <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'center' }}>
                    <Button variant="contained" color="primary" onClick={()=>{
                        dispatch(deleteToken());
                        dispatch(deleteUser());
                        // onConfirm()
                    }}>
                    {/*<Button variant="contained" color="primary" onClick={onConfirm}>*/}
                        Confirm
                    </Button>
                    <Button variant="outlined" color="secondary" onClick={onCancel}>
                        Cancel
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
};

export default MuiModal;
