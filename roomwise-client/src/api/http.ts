export const API_URL = "https://localhost:7161/api";

export class ApiError extends Error {
    status: number;

    constructor(status: number, message: string) {
        super(message);
        this.status = status;
    }
}

export async function request<T>(url: string, options?: RequestInit): Promise<T> {
    const response = await fetch(url, options);
    if (!response.ok)
        throw new ApiError(response.status, await response.text());

    // 204 No Content has no body to parse
    if (response.status === 204)
        return undefined as T;

    return await response.json();
}

// Builds the options for a request that sends JSON
export function jsonOptions(method: string, body: unknown): RequestInit {
    return {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    };
}
