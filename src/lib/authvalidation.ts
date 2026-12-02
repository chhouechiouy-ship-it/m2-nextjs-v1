export type AuthMode = "signin" | "signup";

export type SignInData = {
  email: string;
  password: string;
};

export type SignUpData = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type SignInErrors = Partial<Record<keyof SignInData, string>>;
export type SignUpErrors = Partial<Record<keyof SignUpData, string>>;

export type ValidationOutput<E> = {
  valid: boolean;
  errors: E;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSignIn(data: SignInData): ValidationOutput<SignInErrors> {
  const errors: SignInErrors = {};
  const email = data.email.trim();

  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.password) {
    errors.password = "Password is required.";
  } else if (data.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateSignUp(data: SignUpData): ValidationOutput<SignUpErrors> {
  const errors: SignUpErrors = {};
  const fullName = data.fullName.trim();
  const email = data.email.trim();

  if (!fullName) {
    errors.fullName = "Full name is required.";
  } else if (fullName.length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  }

  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.password) {
    errors.password = "Password is required.";
  } else if (data.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  if (!data.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (data.password !== data.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}