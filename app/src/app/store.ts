import {configureStore} from '@reduxjs/toolkit';
import messengerReducer from '../features/messengerSlice.ts';
import userReducer from '../features/usersSlice.ts'
import {injectStore} from "../api/axiosApi.ts";

export const store = configureStore({
    reducer: {
        messenger: messengerReducer,
        user: userReducer
    },
});
injectStore(store)

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;