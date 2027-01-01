import type { Booking } from "../types";
import { API_URL, jsonOptions, request } from "./http";

const BASE_URL = `${API_URL}/Bookings`;

export const getBookings = () => request<Booking[]>(BASE_URL);
export const addBooking = (booking: Booking) => request<Booking>(BASE_URL, jsonOptions("POST", booking));
export const deleteBooking = (id: number) => request<void>(`${BASE_URL}/${id}`, { method: "DELETE" });
