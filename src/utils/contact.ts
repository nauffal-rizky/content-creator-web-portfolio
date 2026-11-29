export interface ContactInquiryInput {
  name: string;
  email: string;
  inquiryType: string;
  details: string;
}

export function formatInquiryText(input: ContactInquiryInput): string {
  return [
    `Name / Company: ${input.name.trim()}`,
    `Reply Email: ${input.email.trim()}`,
    `Project Type: ${input.inquiryType}`,
    "",
    "Project Brief & Timeline:",
    input.details.trim(),
  ].join("\n");
}

export function buildContactMailtoUrl(
  recipientEmail: string,
  input: ContactInquiryInput,
): string {
  const subject = `[Portfolio Inquiry] ${input.inquiryType} - ${input.name.trim()}`;
  const body = formatInquiryText(input);
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
