import type { Room } from "../types";

const BASE_URL = "https://localhost:7161/api/Rooms";

export class ApiError extends Error {
    status: number;

    constructor(status: number, message: string) {
        super(message);
        this.status = status;
    }
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
    const response = await fetch(url, options);
    if (!response.ok)
        throw new ApiError(response.status, await response.text());

    // 204 No Content has no body to parse
    if (response.status === 204)
        return undefined as T;

    return await response.json();
}

// Builds the options for a request that sends JSON
function jsonOptions(method: string, body: unknown): RequestInit {
    return {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    };
}

export const getRooms = () => request<Room[]>(BASE_URL);
export const getRoom = (id: number) => request<Room>(`${BASE_URL}/${id}`);
export const getRoomsByMinCapacity = (minCapacity: number) =>
    request<Room[]>(`${BASE_URL}/capacity/${minCapacity}`);
export const addRoom = (room: Room) => request<Room>(BASE_URL, jsonOptions("POST", room));
export const updateRoom = (room: Room) =>
    request<void>(`${BASE_URL}/${room.roomId}`, jsonOptions("PUT", room));
export const deleteRoom = (id: number) => request<void>(`${BASE_URL}/${id}`, { method: "DELETE" });
