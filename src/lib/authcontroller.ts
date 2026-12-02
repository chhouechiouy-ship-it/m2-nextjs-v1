import {
  validateSignIn,
  validateSignUp,
  type AuthMode,
  type SignInData,
  type SignInErrors,
  type SignUpData,
  type SignUpErrors,
} from "./authvalidation.js";

export type PasswordTarget = "signin" | "signup" | "confirm";

export type AuthState = {
  mode: AuthMode;
  signIn: SignInData;
  signUp: SignUpData;
  signInErrors: SignInErrors;
  signUpErrors: SignUpErrors;
  showSignInPassword: boolean;
  showSignUpPassword: boolean;
  showConfirmPassword: boolean;
  submitting: boolean;
  statusMessage: string | null;
};

export type AuthSubmitResult =
  | { ok: true; mode: "signin"; payload: SignInData }
  | { ok: true; mode: "signup"; payload: SignUpData }
  | { ok: false; errors: SignInErrors | SignUpErrors };

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class AuthFormController {
  private state: AuthState = {
    mode: "signin",
    signIn: { email: "", password: "" },
    signUp: { fullName: "", email: "", password: "", confirmPassword: "" },
    signInErrors: {},
    signUpErrors: {},
    showSignInPassword: false,
    showSignUpPassword: false,
    showConfirmPassword: false,
    submitting: false,
    statusMessage: null,
  };

  getState(): AuthState {
    return {
      ...this.state,
      signIn: { ...this.state.signIn },
      signUp: { ...this.state.signUp },
      signInErrors: { ...this.state.signInErrors },
      signUpErrors: { ...this.state.signUpErrors },
    };
  }

  setMode(mode: AuthMode): void {
    this.state.mode = mode;
    this.state.statusMessage = null;
    this.state.signInErrors = {};
    this.state.signUpErrors = {};
  }

  togglePasswordVisibility(target: PasswordTarget): void {
    if (target === "signin") {
      this.state.showSignInPassword = !this.state.showSignInPassword;
    } else if (target === "signup") {
      this.state.showSignUpPassword = !this.state.showSignUpPassword;
    } else {
      this.state.showConfirmPassword = !this.state.showConfirmPassword;
    }
  }

  updateSignInField<K extends keyof SignInData>(field: K, value: SignInData[K]): void {
    this.state.signIn[field] = value;
    this.state.statusMessage = null;
    if (Object.keys(this.state.signInErrors).length > 0) {
      this.state.signInErrors = validateSignIn(this.state.signIn).errors;
    }
  }

  updateSignUpField<K extends keyof SignUpData>(field: K, value: SignUpData[K]): void {
    this.state.signUp[field] = value;
    this.state.statusMessage = null;
    if (Object.keys(this.state.signUpErrors).length > 0) {
      this.state.signUpErrors = validateSignUp(this.state.signUp).errors;
    }
  }

  async submitSignIn(): Promise<AuthSubmitResult> {
    this.state.mode = "signin";
    this.state.statusMessage = null;

    const check = validateSignIn(this.state.signIn);
    this.state.signInErrors = check.errors;
    if (!check.valid) return { ok: false, errors: check.errors };

    this.state.submitting = true;
    try {
      await wait(300);
      const payload: SignInData = {
        email: this.state.signIn.email.trim(),
        password: this.state.signIn.password,
      };
      this.state.statusMessage = `Signed in as ${payload.email}.`;
      return { ok: true, mode: "signin", payload };
    } finally {
      this.state.submitting = false;
    }
  }

  async submitSignUp(): Promise<AuthSubmitResult> {
    this.state.mode = "signup";
    this.state.statusMessage = null;

    const check = validateSignUp(this.state.signUp);
    this.state.signUpErrors = check.errors;
    if (!check.valid) return { ok: false, errors: check.errors };

    this.state.submitting = true;
    try {
      await wait(300);
      const payload: SignUpData = {
        fullName: this.state.signUp.fullName.trim(),
        email: this.state.signUp.email.trim(),
        password: this.state.signUp.password,
        confirmPassword: this.state.signUp.confirmPassword,
      };
      this.state.statusMessage = `Account created for ${payload.fullName}.`;
      return { ok: true, mode: "signup", payload };
    } finally {
      this.state.submitting = false;
    }
  }
}