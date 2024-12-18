import React, {useState} from 'react';
import {Button, TextField} from "@mui/material";
import {useAppDispatch} from "../../app/hooks";
import {updateUser} from "../../features/api/accountActions";

interface Props {
    close: () => void;
}

const EditUser = ({close}: Props) => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const dispatch = useAppDispatch();

    const handleClickClear = () => {
        setFirstName("");
        setLastName("");
    };

    const handleClickSave = () => {
        dispatch(updateUser({firstName, lastName}));
        close();
    };

    return (
        <div className=" ">
         <form onSubmit={handleClickSave}>
             <div className="form-group mb-2">
                 <TextField
                     onChange={e => setFirstName(e.target.value.trim())}
                     type="text"
                     value={firstName}
                     placeholder={"First Name"}
                     className="form-control"
                     required
                 />
             </div>
             <div className="form-group mb-2">
                 <TextField
                     onChange={e => setLastName(e.target.value.trim())}
                     type="text"
                     value={lastName}
                     placeholder={"Last Name"}
                     className="form-control"
                     required
                 />
             </div>
             <div className="text-center d-flex justify-content-around pt-5">
                 <Button className="btn btn-outline-secondary" onClick={close}>Cancel</Button>
                 <Button className="btn btn-outline-primary " type={"submit"} >Save</Button>
             </div>
         </form>

        </div>
    );
};

export default EditUser;
