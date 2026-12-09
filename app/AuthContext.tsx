"use client";

import { createContext, useReducer, type Dispatch, type ReactNode } from 'react';

type AuthUser = {
    id: number;
    username: string;
}

type AuthState = {
    isAuthenticated: boolean;
    user: AuthUser | null;
    token: string | null;
}

const initialState: AuthState = {
    isAuthenticated: false,
    user: null,
    token: null,
}

type AuthAction =
    | { type: 'LOGIN_SUCCESS'; user: AuthUser; token: string }
    | { type: 'LOGOUT' };

function authReducer(state: AuthState, action: AuthAction): AuthState {
    switch (action.type) {
        case 'LOGIN_SUCCESS':
            return {
                isAuthenticated: true,
                user: action.user,
                token: action.token
            };
        case 'LOGOUT':
            return initialState;
        default:
            return state;
    }
}

type AuthContextValue = {
    state: AuthState;
    dispatch: Dispatch<AuthAction>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(authReducer, initialState);

    return (
        <AuthContext.Provider value={{ state, dispatch }}>
            {children}
        </AuthContext.Provider>
    );
}