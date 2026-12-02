
import { validateForm, Rules, type ValidationSchema } from "./validator.js";

export type RegistrationForm = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const registrationSchema: ValidationSchema<RegistrationForm> = {
  username: [
    Rules.required("Username is required"),
    Rules.minLength(3, "Username must be at least 3 characters"),
  ],
  email: [
    Rules.required("Email is required"),
    Rules.email(),
  ],
  password: [
    Rules.required("Password is required"),
    Rules.minLength(8, "Password must be at least 8 characters"),
  ],
  confirmPassword: [
    Rules.required("Please confirm your password"),
    Rules.matchesField<RegistrationForm>("password", "Passwords do not match"),
  ],
};

function clearErrors(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>(".error-text").forEach((el) => {
    el.textContent = "";
  });
}

function renderErrors(
  root: ParentNode,
  errors: Partial<Record<keyof RegistrationForm, string>>
): void {
  (Object.keys(errors) as Array<keyof RegistrationForm>).forEach((field) => {
    const message = errors[field];
    const errorEl = root.querySelector<HTMLElement>(`[data-error-for="${field}"]`);
    if (errorEl && message) {
      errorEl.textContent = message;
    }
  });
}

export function initRegistrationForm(formId = "registerForm"): void {
  const form = document.getElementById(formId) as HTMLFormElement | null;
  if (!form) return;

  form.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();

    const formData = new FormData(form);
    const data: RegistrationForm = {
      username: String(formData.get("username") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      confirmPassword: String(formData.get("confirmPassword") ?? ""),
    };

    clearErrors(form);

    const result = validateForm(data, registrationSchema);
    if (!result.isValid) {
      renderErrors(form, result.errors);
      return;
    }

    console.log("Form is valid! Submitting payload:", data);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => initRegistrationForm());
} else {
  initRegistrationForm();
}