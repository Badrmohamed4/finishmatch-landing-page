import type { ApplicationFormValues, FormErrors } from "@/types";

// Simple, permissive patterns tuned for Egyptian phone numbers but not overly strict,
// since applicants may submit landlines or +20 formatted numbers.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[0-9\s()-]{8,16}$/;

export const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB
export const ACCEPTED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "application/pdf",
  "application/zip",
  "application/x-zip-compressed",
];

export function validateApplicationForm(values: ApplicationFormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.companyName.trim()) errors.companyName = "Company name is required.";
  if (!values.ownerName.trim()) errors.ownerName = "Owner full name is required.";

  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!PHONE_REGEX.test(values.phone.trim())) {
    errors.phone = "Enter a valid phone number.";
  }

  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.city.trim()) errors.city = "Company city is required.";

  if (!values.yearsOfExperience.trim()) {
    errors.yearsOfExperience = "Years of experience is required.";
  } else if (
    Number.isNaN(Number(values.yearsOfExperience)) ||
    Number(values.yearsOfExperience) < 0
  ) {
    errors.yearsOfExperience = "Enter a valid number of years.";
  }

  if (!values.companyDescription.trim()) {
    errors.companyDescription = "Company description is required.";
  } else if (values.companyDescription.trim().length < 20) {
    errors.companyDescription = "Please provide at least 20 characters.";
  }

  if (!values.confirmAccuracy) {
    errors.confirmAccuracy = "Please confirm your information is correct.";
  }

  return errors;
}

export function validateFiles(files: File[]): string | null {
  for (const file of files) {
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return `"${file.name}" exceeds the 50 MB limit.`;
    }
    const isAccepted =
      ACCEPTED_FILE_TYPES.includes(file.type) ||
      /\.(jpe?g|png|webp|heic|pdf|zip)$/i.test(file.name);
    if (!isAccepted) {
      return `"${file.name}" is not an accepted file type (images, PDF, or ZIP only).`;
    }
  }
  return null;
}
