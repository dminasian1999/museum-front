import React, {useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {Spinner} from 'react-bootstrap';
import {TextField, Button, InputAdornment, IconButton} from '@mui/material';
import {Visibility, VisibilityOff} from "@mui/icons-material";
import {useAppDispatch, useAppSelector} from "../../app/hooks";
import {registerUser} from "../../features/api/accountActions";
import {defaultPic} from "../../utils/constants";

const Register = () => {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');

    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    // Redux state from user slice
    const {loading, errorMessage} = useAppSelector((state) => state.user);

    const handleSignUp = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(registerUser({login, password, firstName, lastName}));
        navigate('/');
    };

    return (
        <section className="text-center bg-dark">
            <div className="bg-image" style={{height: '400px', backgroundImage: `url(${defaultPic})`}}></div>
            <div className="card mx-4 mx-md-5 shadow-5-strong bg-body-tertiary bg-opacity-75"
                 style={{marginTop: '-300px', backdropFilter: 'blur(5px)'}}>
                <div className="card-body container py-4 px-md-5">
                    <div className="row d-flex justify-content-center">
                        <div className="col-lg-8">
                            <h2 className="fw-bold mb-5">Sign up now</h2>
                            <form onSubmit={handleSignUp}>
                                <div className="row">
                                    <div className="col-md-6 mb-4">
                                        <div className="form-outline input-group mb-4">
                                            <span className="input-group-text"><i className="fa fa-edit"></i></span>
                                            <TextField
                                                type="text"
                                                className="form-control"
                                                value={firstName}
                                                onChange={(e) => setFirstName(e.target.value.trim())}
                                                placeholder="First name"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-4">
                                        <div className="form-outline input-group mb-4">
                                            <span className="input-group-text"><i className="fa fa-edit"></i></span>
                                            <TextField
                                                type="text"
                                                className="form-control"
                                                value={lastName}
                                                onChange={(e) => setLastName(e.target.value.trim())}
                                                placeholder="Last name"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="form-outline input-group mb-4">
                                    <span className="input-group-text"><i className="fa fa-envelope"></i></span>
                                    <TextField
                                        type="text"
                                        className="form-control"
                                        value={login}
                                        onChange={(e) => setLogin(e.target.value.trim())}
                                        placeholder="Email address"
                                        required
                                    />
                                </div>


                                <div className="form-outline input-group mb-4">
                                    <span className="input-group-text"><i className="fa fa-key"></i></span>
                                    <TextField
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

                                <div className="form-check d-flex justify-content-center mb-4">
                                    <TextField className="form-check-input me-2 p-0" type="checkbox" value=""
                                               id="form2Example33"/>
                                    {/*<label className="form-check-label fs-6 text-dark fw-light text-capitalize" htmlFor="form2Example33">*/}
                                    Subscribe to our newsletter
                                    {/*</label>*/}
                                </div>

                                <Button type="submit" className="btn btn-primary btn-block mb-4"  variant={"contained"} disabled={loading}>
                                    {loading ? <Spinner animation="border" size="sm"/> : 'Sign up'}
                                </Button>

                                {/* Error message if registration fails */}
                                {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

                                <hr/>
                                <div className="modal-footer">
                                    Already have an account?
                                    <Link to="/login"> Sign in</Link>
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
