import type { Room } from "../types";
import { API_URL, jsonOptions, request } from "./http";

const BASE_URL = `${API_URL}/Rooms`;

export const getRooms = () => request<Room[]>(BASE_URL);
export const getRoom = (id: number) => request<Room>(`${BASE_URL}/${id}`);
export const getRoomsByMinCapacity = (minCapacity: number) =>
    request<Room[]>(`${BASE_URL}/capacity/${minCapacity}`);
export const addRoom = (room: Room) => request<Room>(BASE_URL, jsonOptions("POST", room));
export const updateRoom = (room: Room) =>
    request<void>(`${BASE_URL}/${room.roomId}`, jsonOptions("PUT", room));
export const deleteRoom = (id: number) => request<void>(`${BASE_URL}/${id}`, { method: "DELETE" });
export const getRoomTypes = () => request<string[]>(`${BASE_URL}/types`);
