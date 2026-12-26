import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type {UserProfile} from '../../utils/types';

const guest: UserProfile = {login: '', firstName: '', lastName: '', roles: []};

const userSlice = createSlice({
    name: 'user',
    initialState: {profile: guest},
    reducers: {
        setSession: (_, {payload}: PayloadAction<{profile: UserProfile; token: string}>) => ({
            profile: payload.profile,
        }),
        signOut: () => ({profile: guest}),
    },
});

export const {setSession, signOut} = userSlice.actions;
export default userSlice.reducer;
