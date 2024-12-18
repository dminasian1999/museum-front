import React, {useState} from 'react';
import Login from './Login';
import Register from './Register';
import {Button} from '@mui/material';

const Guest = () => {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div>
            {isLogin ? <Login /> : <Register />}
            <Button
                variant="contained"
                color="primary"
                onClick={() => setIsLogin(!isLogin)}
            >
                {isLogin ? 'Switch to Register' : 'Switch to Login'}
            </Button>
        </div>
    );
};

export default Guest;
