import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    TextField,
    Button,
    InputAdornment,
    IconButton,
    CircularProgress,
    Alert,
    Checkbox,
    FormControlLabel
} from '@mui/material';
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { registerUser } from "../../features/api/accountActions";
import { defaultPic } from "../../utils/constants";

const Register = () => {
    // State Management
    const [credentials, setCredentials] = useState({
        login: '',
        password: '',
        firstName: '',
        lastName: ''
    });
    const [showPassword, setShowPassword] = useState(false);

    // Redux and Navigation
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { loading, errorMessage } = useAppSelector((state) => state.user);

    // Handlers
    const handleInputChange = (e:any) => {
        const { name, value } = e.target;
        setCredentials((prev) => ({ ...prev, [name]: value.trim() }));
    };

    const handleSignUp = async (e:any) => {
        e.preventDefault();
        try {
            await dispatch(registerUser(credentials)).unwrap();
            navigate('/');
        } catch (error) {
            console.error("Registration failed:", error);
        }
    };

    return (
        <section className="text-center bg-dark">
            <div
                className="bg-image"
                style={{
                    height: '400px',
                    backgroundImage: `url(${defaultPic})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            ></div>
            <div
                className="card mx-4 mx-md-5 shadow-5-strong bg-body-tertiary bg-opacity-75"
                style={{
                    marginTop: '-300px',
                    backdropFilter: 'blur(5px)'
                }}
            >
                <div className="card-body container py-4 px-md-5">
                    <div className="row d-flex justify-content-center">
                        <div className="col-lg-8">
                            <h2 className="fw-bold mb-5">Sign Up Now</h2>
                            <form onSubmit={handleSignUp}>
                                <div className="row">
                                    <div className="col-md-6 mb-4">
                                        <TextField
                                            name="firstName"
                                            label="First Name"
                                            variant="outlined"
                                            fullWidth
                                            value={credentials.firstName}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6 mb-4">
                                        <TextField
                                            name="lastName"
                                            label="Last Name"
                                            variant="outlined"
                                            fullWidth
                                            value={credentials.lastName}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>

                                <TextField
                                    name="login"
                                    label="Email Address"
                                    type="email"
                                    variant="outlined"
                                    fullWidth
                                    className="mb-4"
                                    value={credentials.login}
                                    onChange={handleInputChange}
                                    required
                                />

                                <TextField
                                    name="password"
                                    label="Password"
                                    type={showPassword ? 'text' : 'password'}
                                    variant="outlined"
                                    fullWidth
                                    className="mb-4"
                                    value={credentials.password}
                                    onChange={handleInputChange}
                                    required
                                    InputProps={{
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    edge="end"
                                                >
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        )
                                    }}
                                />

                                <FormControlLabel
                                    control={<Checkbox color="primary" />}
                                    label="Subscribe to our newsletter"
                                    className="mb-4"
                                />

                                <Button
                                    type="submit"
                                    variant="contained"
                                    color="primary"
                                    fullWidth
                                    disabled={loading}
                                >
                                    {loading ? <CircularProgress size={24} /> : 'Sign Up'}
                                </Button>

                                {errorMessage && (
                                    <Alert severity="error" className="mt-3">
                                        {errorMessage}
                                    </Alert>
                                )}

                                <hr />
                                <div className="modal-footer">
                                    Already have an account? <Link to="/login">Sign In</Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Register;
