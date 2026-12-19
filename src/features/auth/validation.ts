export const PASSWORD_MIN_LENGTH = 10;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Field name -> error message. A missing key means the field is valid. */
export type FieldErrors<Field extends string> = Partial<Record<Field, string>>;

/** Each validator returns an error message, or `undefined` when the value is valid. */
export function validateRequired(
  value: string,
  message: string,
): string | undefined {
  return value.trim() === "" ? message : undefined;
}

export function validateEmail(value: string): string | undefined {
  const email = value.trim();
  if (email === "") return "Enter your email address.";
  if (!EMAIL_PATTERN.test(email)) return "Enter a valid email address.";
  return undefined;
}

export function validateNewPassword(value: string): string | undefined {
  if (value === "") return "Create a password.";
  if (value.length < PASSWORD_MIN_LENGTH) {
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`;
  }
  return undefined;
}

export function hasErrors(errors: FieldErrors<string>): boolean {
  return Object.values(errors).some(Boolean);
}
