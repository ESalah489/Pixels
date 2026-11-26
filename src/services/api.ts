export class ApiClientError extends Error {
  public readonly status: number;
  public readonly fieldErrors?: Readonly<Record<string, string[]>>;

  constructor(
    message: string,
    status: number,
    fieldErrors?: Readonly<Record<string, string[]>>
  ) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

export async function postJson<TPayload, TResponse>(
  endpoint: string,
  payload: TPayload
): Promise<{ readonly status: number; readonly ok: boolean; readonly data: TResponse }> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json()) as TResponse;

  return {
    status: response.status,
    ok: response.ok,
    data,
  };
}
