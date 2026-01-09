// lib/api.ts

// Detecta se está rodando dentro de um Dev Container
const isDevContainer =
  typeof process !== "undefined" &&
  (process.env.REMOTE_CONTAINERS === "true" ||
    process.env.CODESPACES === "true");

// URL da API
const getApiUrl = () => {
  // Client-side (navegador)
  if (typeof window !== "undefined") {
    return process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
  }

  // Server-side dentro do Dev Container
  if (isDevContainer) {
    return process.env.DOCKER_API_URL || "http://nexus-api:8080";
  }

  // Server-side local
  return process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
};

const API_BASE_URL = getApiUrl();

interface RequestOptions extends RequestInit {
  token?: string;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL.replace(/\/$/, "");
  }

  private async request<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<T> {
    const { token, ...customConfig } = options;

    // Normaliza headers para Record<string, string>
    const normalizeHeaders = (
      headers?: HeadersInit
    ): Record<string, string> => {
      if (!headers) return {};
      if (headers instanceof Headers) {
        const result: Record<string, string> = {};
        headers.forEach((value, key) => {
          result[key] = value;
        });
        return result;
      }
      if (Array.isArray(headers)) {
        return Object.fromEntries(headers);
      }
      return headers as Record<string, string>;
    };

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...normalizeHeaders(customConfig.headers),
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const config: RequestInit = {
      ...customConfig,
      headers,
    };

    try {
      const url = `${this.baseURL}${endpoint}`;

      // Log em desenvolvimento
      if (process.env.NODE_ENV === "development") {
        console.log("🔌 Requisição para:", url);
      }

      const response = await fetch(url, config);

      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.message || `Erro: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("❌ Erro na requisição:", error);
      throw error;
    }
  }

  async get<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: "GET" });
  }

  async post<T>(
    endpoint: string,
    data: unknown,
    options?: RequestOptions
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async put<T>(
    endpoint: string,
    data: unknown,
    options?: RequestOptions
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: "DELETE" });
  }

  async patch<T>(
    endpoint: string,
    data: unknown,
    options?: RequestOptions
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }
}

export const api = new ApiClient(API_BASE_URL);
