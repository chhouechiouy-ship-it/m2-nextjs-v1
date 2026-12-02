export type ContactFormValues = {
  fullName: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const MAX_MESSAGE_LENGTH = 500;

export function validateField<K extends keyof ContactFormValues>(
  field: K,
  value: ContactFormValues[K]
): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case "fullName":
      if (!trimmed) return "Full name is required.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      return undefined;

    case "email":
      if (!trimmed) return "Email address is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return "Please enter a valid email address.";
      }
      return undefined;

    case "subject":
      if (!trimmed) return "Please select a subject.";
      return undefined;

    case "message":
      if (!trimmed) return "Message cannot be empty.";
      if (trimmed.length < 10) return "Message must be at least 10 characters.";
      if (trimmed.length > MAX_MESSAGE_LENGTH) {
        return `Message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`;
      }
      return undefined;
  }
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  (Object.keys(values) as Array<keyof ContactFormValues>).forEach((field) => {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  });
  return errors;
}

export function initContactForm(formId: string): void {
  const form = document.getElementById(formId) as HTMLFormElement | null;
  if (!form) return;

  const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const statusEl = form.querySelector<HTMLElement>("[data-form-status]");
  const charCountEl = form.querySelector<HTMLElement>("[data-char-count]");
  const messageInput = form.querySelector<HTMLTextAreaElement>('[name="message"]');

  const touched = new Set<keyof ContactFormValues>();

  const setFieldUI = (field: keyof ContactFormValues, error?: string) => {
    const input = form.querySelector<HTMLElement>(`[name="${field}"]`);
    const errorEl = form.querySelector<HTMLElement>(`[data-error-for="${field}"]`);

    if (errorEl) errorEl.textContent = error ?? "";

    if (input) {
      input.classList.toggle("is-invalid", Boolean(error));
      input.classList.toggle("is-valid", !error && touched.has(field));
      input.setAttribute("aria-invalid", String(Boolean(error)));
    }
  };

  // Character counter for message
  messageInput?.addEventListener("input", () => {
    if (charCountEl) {
      charCountEl.textContent = `${messageInput.value.length} / ${MAX_MESSAGE_LENGTH}`;
    }
  });

  // Live validation on blur & input (after first touch)
  const fields: Array<keyof ContactFormValues> = [
    "fullName",
    "email",
    "subject",
    "message",
  ];

  fields.forEach((field) => {
    const el = form.querySelector<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >(`[name="${field}"]`);
    if (!el) return;

    el.addEventListener("blur", () => {
      touched.add(field);
      setFieldUI(field, validateField(field, el.value));
    });

    el.addEventListener("input", () => {
      if (touched.has(field)) {
        setFieldUI(field, validateField(field, el.value));
      }
    });
  });

  // Form submission
  form.addEventListener("submit", async (event: SubmitEvent) => {
    event.preventDefault();
    if (statusEl) {
      statusEl.textContent = "";
      statusEl.className = "";
    }

    const data = new FormData(form);
    const values: ContactFormValues = {
      fullName: String(data.get("fullName") ?? ""),
      email: String(data.get("email") ?? ""),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    const errors = validateContactForm(values);

    fields.forEach((field) => {
      touched.add(field);
      setFieldUI(field, errors[field]);
    });

    if (Object.keys(errors).length > 0) {
      const firstInvalid = form.querySelector<HTMLElement>(".is-invalid");
      firstInvalid?.focus();
      return;
    }

    // Simulated async submission with loading state
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 900));

      if (statusEl) {
        statusEl.textContent = "Message sent! We will get back to you shortly.";
        statusEl.classList.add("status-success");
      }

      form.reset();
      touched.clear();
      if (charCountEl) charCountEl.textContent = `0 / ${MAX_MESSAGE_LENGTH}`;
      fields.forEach((field) => {
        const input = form.querySelector<HTMLElement>(`[name="${field}"]`);
        input?.classList.remove("is-valid", "is-invalid");
      });
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initContactForm("contactForm");
});