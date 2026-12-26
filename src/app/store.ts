import {configureStore} from '@reduxjs/toolkit';
import token from '../features/slices/tokenSlice';
import user from '../features/slices/userSlice';

// Remove credentials persisted by older releases without clearing unrelated site data.
try {
    localStorage.removeItem('state');
    localStorage.removeItem('time');
} catch {
    // Storage may be unavailable in private browsing. The store only needs memory.
}

export const store = configureStore({
    reducer: {token, user},
    // HTTP Basic carries the password, so keep credentials out of DevTools history.
    devTools: false,
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
