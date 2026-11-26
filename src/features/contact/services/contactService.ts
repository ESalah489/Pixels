import { ApiClientError, postJson } from "@/services/api";
import type {
  ContactApiResponse,
  ContactApiSuccessResponse,
  ContactFormValues,
} from "@/types";

export async function submitContactInquiry(
  payload: ContactFormValues
): Promise<ContactApiSuccessResponse> {
  const { status, ok, data } = await postJson<
    ContactFormValues,
    ContactApiResponse
  >("/api/contact", payload);

  if (!ok || !data.ok) {
    const errorMessage = data.ok
      ? "Transmission rejected by server."
      : data.error;
    const fieldErrors = data.ok ? undefined : data.fieldErrors;
    throw new ApiClientError(errorMessage, status, fieldErrors);
  }

  return data;
}
