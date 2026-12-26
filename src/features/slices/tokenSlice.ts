import {createReducer} from '@reduxjs/toolkit';
import {setSession, signOut} from './userSlice';

export default createReducer('', builder => {
    builder
        .addCase(setSession, (_, action) => action.payload.token)
        .addCase(signOut, () => '');
});
