import { siteConfig } from "@/config/site";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type ApiConfig = {
  getToken: () => string | null;
  onUnauthorized: () => void;
};

const apiConfig: ApiConfig = {
  getToken: () => null,
  onUnauthorized: () => {},
};

export function configureApi(config: ApiConfig) {
  apiConfig.getToken = config.getToken;
  apiConfig.onUnauthorized = config.onUnauthorized;
}

type RequestOptions = {
  method?: string;
  body?: unknown;
  auth?: boolean;
  query?: Record<string, string | number | undefined>;
};

function buildUrl(path: string, query?: RequestOptions["query"]) {
  const url = new URL(path, siteConfig.apiUrl);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
  }
  return url.toString();
}

export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers = new Headers();
  const auth = options.auth !== false;
  if (auth) {
    const token = apiConfig.getToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }
  if (options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  let response: Response;
  try {
    response = await fetch(buildUrl(path, options.query), {
      method: options.method ?? (options.body !== undefined ? "POST" : "GET"),
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      cache: "no-store",
    });
  } catch {
    throw new ApiError(0, "Нет связи с сервером");
  }

  if (response.status === 401 && auth) {
    apiConfig.onUnauthorized();
    throw new ApiError(401, "Нужно войти снова");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  if (!response.ok) {
    throw new ApiError(response.status, `Ошибка ${response.status}`);
  }

  const text = await response.text();
  if (!text) {
    return undefined as T;
  }

  return JSON.parse(text) as T;
}
