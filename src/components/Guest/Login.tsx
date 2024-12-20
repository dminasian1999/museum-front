import React, {useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {Spinner} from 'react-bootstrap';
import {Button, Checkbox, IconButton, InputAdornment, TextField} from '@mui/material';
import {Visibility, VisibilityOff} from '@mui/icons-material';
import {useAppDispatch, useAppSelector} from "../../app/hooks";
import {fetchUser} from "../../features/api/accountActions";
import {createToken, defaultPic} from "../../utils/constants";


const Login = () => {
    const [login, setLogin] = useState('');
    const [password,setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false); // Add state for "Remember me"
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleSignIn = async (e:any) => {
        e.preventDefault();
        //
        // if (!login || !password) {
        //     alert('Please fill in all fields.');
        //     return;
        // }
        // try {
        //     setLoading(true)
          await  dispatch(fetchUser(createToken(login, password)));

        // }catch (error) {
        //     setErrorMessage("Error fetching post data.");
        // } finally {
        //     setLoading(false);
        // }
        // Navigate to the default page after login
        navigate(-1);
    };

    const handleRememberMeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRememberMe(event.target.checked);
    };

    return (
        <section className="text-center bg-dark">
            <div
                className="bg-image"
                style={{
                    height: '400px',
                    backgroundImage: `url(${defaultPic})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            ></div>
            <div
                className="card mx-4 mx-md-5 shadow-5-strong bg-body-tertiary bg-opacity-75"
                style={{
                    marginTop: '-300px',
                    backdropFilter: 'blur(5px)',
                }}
            >
                <div className="card-body container py-4 px-md-5">
                    <div className="row d-flex justify-content-center">
                        <div className="col-lg-8">
                            <h2 className="fw-bold mb-5">Sign in</h2>
                            <form onSubmit={handleSignIn}>
                                {/* Login Input */}
                                <div className="form-outline input-group mb-4">
                                    <TextField
                                        id="login"
                                        label="login"
                                        variant="outlined"
                                        type="text"
                                        value={login}
                                        onChange={(e) => setLogin(e.target.value.trim())}
                                        fullWidth
                                        required
                                    />
                                </div>

                                {/* Password Input */}
                                <div className="form-outline input-group mb-4">
                                    <TextField
                                        id="password"
                                        label="password"
                                        type={showPassword ? 'text' : 'password'}
                                        className="form-control"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value.trim())}
                                        placeholder="Password"
                                        required
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        onClick={() => setShowPassword(!showPassword)}
                                                        edge="end"
                                                        aria-label="Toggle password visibility"
                                                    >
                                                        {showPassword ? <VisibilityOff/> : <Visibility/>}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                </div>

                                {/* Remember Me Checkbox */}
                                <div className="form-check d-flex justify-content-center mb-4">
                                    <label
                                        className="form-check-label fs-6 text-dark fw-light text-capitalize"
                                        htmlFor="rememberMe"
                                    >
                                        <Checkbox
                                            id="rememberMe"
                                            checked={rememberMe}
                                            onChange={handleRememberMeChange}
                                            color="primary" // You can adjust the color as needed
                                        />
                                        Remember me
                                    </label>
                                </div>

                                {/* Submit Button with Spinner */}
                                <Button type="submit" color={"info"} variant={"contained"} className="mb-4">
                                    {loading ? <Spinner animation="border" size="sm" /> : 'Sign in'}
                                </Button>

                                {/* Error Message */}
                                {errorMessage && (
                                    <div className="alert alert-danger" role="alert">
                                        {errorMessage}
                                    </div>
                                )}

                                <hr />
                                {/* Footer Links */}
                                <div className="modal-footer justify-content-center">
                                    <p className="me-1">Forgot</p>
                                    <Link to="#">Password</Link>?
                                    <p className="mx-1">Not a member?</p>
                                    <Link className="me-0" to="/register">
                                        Sign up
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Login;
