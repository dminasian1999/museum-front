import React, {useState} from 'react';
import Login from './Login';
import Register from './Register';
import {Button} from '@mui/material';

const Guest = () => {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="guest-wrapper">
            {isLogin ? <Login/> : <Register/>}
            <div className="text-center py-4">
                <Button
                    variant="outlined"
                    color="inherit"
                    onClick={() => setIsLogin(!isLogin)}
                    sx={{
                        borderRadius: '10px',
                        textTransform: 'none',
                        fontSize: '1rem',
                        padding: '8px 20px',
                        borderColor: 'rgba(255, 255, 255, 0.5)',
                        color: 'white',
                        '&:hover': {
                            borderColor: 'white',
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        }
                    }}
                >
                    {isLogin ? 'Switch to Register' : 'Switch to Login'}
                </Button>
            </div>
        </div>
    );
};

export default Guest;
