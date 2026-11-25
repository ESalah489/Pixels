export function formatIndex(index: number): string {
  return String(index).padStart(2, "0");
}

export function formatPhoneHref(phone: string): string {
  const normalized = phone.replace(/[^\d+]/g, "");
  return `tel:${normalized}`;
}

export function generateReferenceCode(prefix = "PXL"): string {
  const randomSegment = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${randomSegment}`;
}
