import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../../types/auth";
import { saveToStorage, getFromStorage } from "../../utils/storage";

interface AuthState {
    isAuthenticated: boolean;
    token: string | null;
    user: User | null;
}

// טוען מידע מ-localStorage אם קיים
const loadAuthFromStorage = (): AuthState => {
    const token = getFromStorage("token") as string | null;
    const user = getFromStorage("user") as User | null;
    
    if (token && user) {
        return {
            isAuthenticated: true,
            token,
            user,
        };
    }
    
    return {
        isAuthenticated: false,
        token: null,
        user: null,
    };
};

const initialState: AuthState = loadAuthFromStorage();
export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginSuccess: (state, action: PayloadAction<{ token: string; user: User }>) => {
            state.isAuthenticated = true;   
            state.token = action.payload.token;
            state.user = action.payload.user;
            saveToStorage("token", action.payload.token);
            saveToStorage("user", action.payload.user);
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.token = null;
            state.user = null;
            saveToStorage("token", null);
            saveToStorage("user", null);
        },
    },
});
export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;