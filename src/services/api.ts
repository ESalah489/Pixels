import type {
  ContactApiResponse,
  ContactApiSuccessResponse,
  ContactFormValues,
} from "@/types";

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

export async function submitContactInquiry(
  payload: ContactFormValues
): Promise<ContactApiSuccessResponse> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json()) as ContactApiResponse;

  if (!response.ok || !data.ok) {
    const errorMessage = data.ok
      ? "Transmission rejected by server."
      : data.error;
    const fieldErrors = data.ok ? undefined : data.fieldErrors;
    throw new ApiClientError(errorMessage, response.status, fieldErrors);
  }

  return data;
}
