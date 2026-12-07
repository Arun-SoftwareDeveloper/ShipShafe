import type { ApiResponse } from '@shipshape/shared-types';
import { useAuthStore } from '@/store/useAuthStore';

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

export class ApiClientError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string
  ) {
    super(message);
    this.name = 'ApiClientError';
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit & { token?: string | null; timeoutMs?: number } = {}
): Promise<T> {
  const { token, timeoutMs = 15000, headers, ...init } = options;
  const authToken = token !== undefined ? token : useAuthStore.getState().token;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        ...(headers ?? {}),
      },
    });

    const json = (await res.json()) as ApiResponse<T>;
    if (!res.ok || !json.success) {
      if (res.status === 401 && authToken) {
        useAuthStore.getState().clearSession();
      }
      throw new ApiClientError(
        res.status,
        json.error?.code ?? 'API_ERROR',
        json.error?.message ?? `Request failed with HTTP ${res.status}`
      );
    }

    return json.data as T;
  } catch (err) {
    if (err instanceof ApiClientError) throw err;
    if ((err as Error)?.name === 'AbortError') {
      throw new ApiClientError(408, 'TIMEOUT', 'This is taking longer than expected. Please try again.');
    }
    throw new ApiClientError(
      0,
      'NETWORK_ERROR',
      'Unable to connect to the ShipShape API. Please check your connection.'
    );
  } finally {
    clearTimeout(timer);
  }
}
