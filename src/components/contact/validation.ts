export const PROJECT_TYPES = [
  "Residential architecture",
  "Interior design",
  "Commercial space",
  "Consultation",
  "Not sure yet",
] as const;

export const TIMELINES = ["Within 6 months", "6 to 12 months", "More than a year", "Just exploring"] as const;

export const MESSAGE_MIN = 30;
export const MESSAGE_MAX = 2000;

export interface EnquiryValues {
  name: string;
  email: string;
  projectType: string;
  location: string;
  timeline: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

export const emptyEnquiry: EnquiryValues = {
  name: "",
  email: "",
  projectType: "",
  location: "",
  timeline: "",
  message: "",
};

// Pragmatic check: something@something.tld, no spaces.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(field: keyof EnquiryValues, values: EnquiryValues): string | undefined {
  const value = values[field].trim();
  switch (field) {
    case "name":
      if (!value) return "Enter your name.";
      if (value.length < 2) return "Name must be at least 2 characters.";
      return;
    case "email":
      if (!value) return "Enter your email address.";
      if (!EMAIL.test(value)) return "Enter an email address in the format name@example.com.";
      return;
    case "projectType":
      if (!value) return "Choose the kind of project.";
      return;
    case "message":
      if (!value) return "Tell us a little about the project.";
      if (value.length < MESSAGE_MIN)
        return `Add a little more detail: at least ${MESSAGE_MIN} characters (${value.length} so far).`;
      if (value.length > MESSAGE_MAX) return `Shorten the message to ${MESSAGE_MAX} characters or fewer.`;
      return;
    default:
      return;
  }
}

export function validateAll(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  (Object.keys(values) as (keyof EnquiryValues)[]).forEach((field) => {
    const error = validateField(field, values);
    if (error) errors[field] = error;
  });
  return errors;
}
