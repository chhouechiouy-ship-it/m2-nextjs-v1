"use client";

import RegisterForm, { type RegisterFormValues } from "./RegisterForm";

type ApiErrorBody = {
  message?: string;
};

export function App() {
  async function handleRegister(values: RegisterFormValues) {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      let detail = `Registration failed with status ${response.status}`;
      try {
        const body = (await response.json()) as ApiErrorBody;
        if (body.message) {
          detail = body.message;
        }
      } catch {
        // Keep HTTP status fallback when response is not valid JSON.
      }
      throw new Error(detail);
    }
  }

  return (
    <main>
      <RegisterForm onSubmit={handleRegister} />
    </main>
  );
}

export default App;