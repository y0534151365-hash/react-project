import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../index";

export const selectAuth = (state: RootState) => state.auth;

export const selectIsAuthenticated = createSelector(
    [selectAuth],
    (auth) => auth.isAuthenticated
);
export const selectCurrentUser = createSelector(
    [selectAuth],
    (auth) => auth.user
);
export const selectAuthRole = createSelector(
    [selectAuth],
    (auth) => auth.user?.role
);