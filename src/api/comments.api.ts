import http from "./http";
import type { Comment } from "../types/comment";

export const getComments = async (ticketId: string | number): Promise<Comment[]> => {
  const response = await http.get<Comment[]>(`tickets/${ticketId}/comments`);
  return response.data;
};

export const addCommentToTicket = async (ticketId: string | number, commentData: Comment): Promise<Comment> => {
  const response = await http.post<Comment>(`tickets/${ticketId}/comments`, commentData);
  return response.data;
};