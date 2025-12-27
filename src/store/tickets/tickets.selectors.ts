import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../index";
import type { TicketState } from "./tickets.slice";

export const selectTicket = (state: RootState): TicketState  => state.tickets;

export const selectAllTickets = createSelector(
    [selectTicket],
    (ticket) => ticket.tickets
);
export const selectSelectedTicket = createSelector(
    [selectTicket],
    (ticket) => ticket.selectedTicket
);
export const selectTicketLoading = createSelector(
    [selectTicket],
    (ticket) => ticket.loading
);
export const selectTicketError = createSelector(
    [selectTicket],
    (ticket) => ticket.error
);

