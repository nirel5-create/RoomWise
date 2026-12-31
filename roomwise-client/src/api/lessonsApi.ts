import type { Lesson } from "../types";
import { API_URL, request } from "./http";

export const getLessons = () => request<Lesson[]>(`${API_URL}/Lessons`);
