export const enquiryServices = ["Website development", "Custom business software", "Android / iOS app development", "AI & workflow automation", "Maintenance & support", "Not sure yet"] as const;
export const businessEmails = { hello: "hello@lumenspirelabs.com", sales: "sales@lumenspirelabs.com", careers: "careers@lumenspirelabs.com", support: "support@lumenspirelabs.com" } as const;

export function validateEnquiry(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const fields = input as Record<string, unknown>;
  const get = (key: string) => typeof fields[key] === "string" ? (fields[key] as string).trim() : "";
  const name = get("name"), business = get("business"), email = get("email"), phone = get("phone"), service = get("service"), details = get("details");
  if (name.length < 2 || name.length > 100 || /[\r\n]/.test(name) || business.length > 150 || email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.length > 30 || (phone && (!/^[+\d ().-]+$/.test(phone) || phone.replace(/\D/g, "").length < 7 || phone.replace(/\D/g, "").length > 15)) || !enquiryServices.some(item => item === service) || details.length < 10 || details.length > 1500) return null;
  return { name, business, email, phone, service, details };
}
