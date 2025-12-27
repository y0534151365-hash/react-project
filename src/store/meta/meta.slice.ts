import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../index";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { StatusAndPriority } from "../../types/meta";

interface MetaState {
    statuses: StatusAndPriority[];
    priorities: StatusAndPriority[];
    loading?: boolean;
    error?: string;
}
const initialState: MetaState = {
    statuses: [],
    priorities: [],
    loading: false,
    error: undefined,
};
export const metaSlice = createSlice({
    name: "meta",   
    initialState,
    reducers: {
        startMetaLoading: (state) => {
            state.loading = true;
            state.error = undefined;
        },
        metaLoadingFailed: (state, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
        },
        setStatuses: (state, action: PayloadAction<StatusAndPriority[]>) => {
            state.statuses = action.payload;
            state.loading = false;
            state.error = undefined;
        },
        setPriorities: (state, action: PayloadAction<StatusAndPriority[]>) => {
            state.priorities = action.payload;  
            state.loading = false;
            state.error = undefined;
        },

    },
});

export const { setStatuses, setPriorities } = metaSlice.actions;
export default metaSlice.reducer;