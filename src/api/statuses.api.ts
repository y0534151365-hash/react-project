import axios from "axios";
import { apiBaseUrl } from "../config/env";
import type { StatusAndPriority } from "../types/meta";
import http from "./http";

export const getStatuses = async (): Promise<StatusAndPriority[]> => {
    const response = await http.get<StatusAndPriority[]>('/statuses');
    return response.data;
}
export const createStatuses = async (statusData: StatusAndPriority): Promise<void> => {
    await http.post<void>('/statuses', statusData);
}