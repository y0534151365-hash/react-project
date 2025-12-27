import axios from "axios";
import http from "./http";
import type { StatusAndPriority } from "../types/meta";
import { apiBaseUrl } from "../config/env";

export const getPriorities = async (): Promise<StatusAndPriority[]> => {
    const response = await http.get<StatusAndPriority[]>('/priorities');
    return response.data;
}
export const createPriority = async (priorityData: StatusAndPriority): Promise<void> => {
    await http.post<void>('/priorities', priorityData);
}