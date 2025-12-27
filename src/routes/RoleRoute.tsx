import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { User } from "../types/auth";
import { selectCurrentUser } from "../store/auth/auth.selectors";
import { paths } from "./paths";
type RoleRouteProps = {
    children: React.ReactNode;
    allowedRoles: User["role"][];
    faultPath?: string;
};
export default function RoleRoute({children, allowedRoles, faultPath}: RoleRouteProps) {
    const currentUser = useSelector(selectCurrentUser);
    if(!currentUser )
    {
        return <Navigate to={paths.login} />;
    }
    if ( !allowedRoles.includes(currentUser.role)) {
        return <Navigate to={faultPath ?? paths.dashboard} />;
    }
    return <>{children}</>;
}
