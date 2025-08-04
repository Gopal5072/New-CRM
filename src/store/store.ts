import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import dealReducer from './slices/dealSlice';
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    deals: dealReducer,
    users: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch; 