import React from "react";
import { paths } from "./paths";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "../store/auth/auth.selectors";
import { getFromStorage } from "../utils/storage";


export default function ProtectedRoute({children}: {children: React.ReactNode}) {
    const isAuthenticated = useSelector(selectIsAuthenticated);
    
    // Additional check in localStorage in case the state hasn't loaded yet
    if (!isAuthenticated) {
        const token = getFromStorage("token");
        if (!token) {
            return <Navigate to={paths.login} />;   
        }
    }
    
    return <>{children}</>;
}
