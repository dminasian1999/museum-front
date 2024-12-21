import React from 'react';
import { Modal, Fade, Backdrop, Box, Typography, Button, Paper } from '@mui/material';
import { useDispatch } from 'react-redux';
import { deleteUser } from '../../features/slices/userSlice';
import { deleteToken } from '../../features/slices/tokenSlice';

interface LogoutConfirmationModalProps {
    open: boolean;
    onCancel: () => void; // Function to close the modal
}

const LogoutConfirmationModal: React.FC<LogoutConfirmationModalProps> = ({ open, onCancel }) => {
    const dispatch = useDispatch();

    const handleClickLogout = () => {
        dispatch(deleteUser());
        dispatch(deleteToken());
        onCancel(); // Close modal after logout
    };

    return (
        <Modal
            open={open}
            onClose={onCancel}
            closeAfterTransition
            BackdropComponent={Backdrop}
            BackdropProps={{ timeout: 500 }}
            aria-labelledby="logout-confirm-title"
            aria-describedby="logout-confirm-description"
        >
            <Fade in={open}>
                <Paper
                    elevation={3}
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        p: 4,
                        borderRadius: 3,
                        textAlign: 'center',
                        maxWidth: 400,
                        width: '100%',
                    }}
                >
                    <Typography id="logout-confirm-title" variant="h6" color="text.primary" gutterBottom>
                        Confirm Logout
                    </Typography>
                    <Typography id="logout-confirm-description" color="text.secondary">
                        Are you sure you want to log out?
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-evenly', mt: 4 }}>
                        <Button
                            variant="contained"
                            color="error"
                            onClick={handleClickLogout}
                            sx={{ minWidth: 100 }}
                        >
                            Yes
                        </Button>
                        <Button
                            variant="outlined"
                            color="primary"
                            onClick={onCancel}
                            sx={{ minWidth: 100 }}
                        >
                            No
                        </Button>
                    </Box>
                </Paper>
            </Fade>
        </Modal>
    );
};

export default LogoutConfirmationModal;
