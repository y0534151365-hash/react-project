import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Ticket } from "../../types/ticket";

export interface TicketState {
    tickets: Ticket[];
    selectedTicket: Ticket | null;
    loading: boolean;
    error: string | null;
}
const initialState: TicketState = {
    tickets: [],
    selectedTicket: null,
    loading: false,
    error: null,    
};
export const ticketSlice = createSlice({
    name: "tickets",
    initialState,
    reducers: {
        fetchTicketsStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchTicketsSuccess: (state, action: PayloadAction<Ticket[]>) => {
            state.loading = false;
            state.tickets = action.payload;
        },
        fetchTicketsFailure: (state, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
        },
        selectTicket: (state, action: PayloadAction<Ticket | null>) => {
            state.selectedTicket = action.payload;
        },
    },
});
export const { fetchTicketsStart, fetchTicketsSuccess, fetchTicketsFailure, selectTicket } = ticketSlice.actions;
export default ticketSlice.reducer;
