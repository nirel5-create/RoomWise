import type { Group } from "../types";
import { API_URL, jsonOptions, request } from "./http";

const BASE_URL = `${API_URL}/Groups`;

export const getGroups = () => request<Group[]>(BASE_URL);
export const getGroup = (id: number) => request<Group>(`${BASE_URL}/${id}`);
export const addGroup = (group: Group) => request<Group>(BASE_URL, jsonOptions("POST", group));
export const updateGroup = (group: Group) =>
    request<void>(`${BASE_URL}/${group.groupId}`, jsonOptions("PUT", group));
export const deleteGroup = (id: number) => request<void>(`${BASE_URL}/${id}`, { method: "DELETE" });
