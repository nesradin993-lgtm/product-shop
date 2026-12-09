// Our own error type: a normal Error that also remembers the status number
export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = "HttpError";
  }
}

// One helper that every request can use
export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init);

  if (!response.ok) {
    throw new HttpError(response.status, `${response.status} ${response.statusText} for ${url}`);
  }

  return response.json() as Promise<T>;
}