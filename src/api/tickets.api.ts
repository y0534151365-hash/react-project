import http from "./http";
import type { Ticket,createTicketDTO , updateTicketDTO } from "../types/ticket";



export const getTickets = async (): Promise<Ticket[]> => {
  const response = await http.get<Ticket[]>("/tickets");
  return response.data;
};
export const getTicketById = async (id: string): Promise<Ticket> => {
  const response = await http.get<Ticket>(`/tickets/${id}`);
  return response.data;
};
export const createTicket = async (ticketData: createTicketDTO) => {
  const response = await http.post<Ticket>("/tickets", ticketData);
  return response.data;
};
export const updateTicket = async (id: number, ticketData: updateTicketDTO): Promise<Ticket> => {
  const response = await http.patch<Ticket>(`/tickets/${id}`, ticketData);
  return response.data;
};

export const deleteTicket = async (id: string) => {
  const response = await http.delete(`/tickets/${id}`);
  return response.data;
};