import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../index";
import type { StatusAndPriority } from "../../types/meta";

export const selectMeta = (state: RootState) => state.meta;

export const selectStatuses = createSelector(
    [selectMeta],
    (meta): StatusAndPriority[] => meta?.statuses ||[]
);
export const selectPriorities = createSelector(
    [selectMeta],
    (meta): StatusAndPriority[] => meta?.priorities ||[]
);
