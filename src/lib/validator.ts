
export type FormValues = Record<string, unknown>;

export type ValidationRule<T> = (
  value: T,
  formData?: FormValues
) => string | null;

export type ValidationSchema<T extends object> = {
  [K in keyof T]?: ValidationRule<T[K]>[];
};

export type ValidationErrors<T extends object> = {
  [K in keyof T]?: string;
};

export interface ValidationResult<T extends object> {
  isValid: boolean;
  errors: ValidationErrors<T>;
}

export interface MatchesFieldOptions {
  allowEmpty?: boolean;
  trimStrings?: boolean;
}

export const Rules = {
  required:
    (message = "This field is required"): ValidationRule<unknown> =>
    (value) => {
      if (
        value === null ||
        value === undefined ||
        String(value).trim() === ""
      ) {
        return message;
      }
      return null;
    },

  minLength:
    (min: number, message?: string): ValidationRule<string> =>
    (value) => {
      if (value && value.length < min) {
        return message || `Must be at least ${min} characters`;
      }
      return null;
    },

  email:
    (message = "Please enter a valid email address"): ValidationRule<string> =>
    (value) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value && !emailRegex.test(value)) {
        return message;
      }
      return null;
    },

  matchesField:
    <T extends object>(
      fieldName: keyof T,
      message = "Fields do not match",
      options?: MatchesFieldOptions
    ): ValidationRule<any> =>
    (value, formData) => {
      const allowEmpty = options?.allowEmpty ?? true;
      const trimStrings = options?.trimStrings ?? false;

      if (!formData) {
        return message;
      }

      const isEmpty =
        value === undefined ||
        value === null ||
        (typeof value === "string" && value.trim() === "");

      if (allowEmpty && isEmpty) {
        return null;
      }

      let left: unknown = value;
      let right: unknown = formData[fieldName as string];

      if (trimStrings && typeof left === "string" && typeof right === "string") {
        left = left.trim();
        right = right.trim();
      }

      return left !== right ? message : null;
    },
};

export function validateForm<T extends object>(
  data: T,
  schema: ValidationSchema<T>
): ValidationResult<T> {
  const errors: ValidationErrors<T> = {};
  let isValid = true;

  for (const field of Object.keys(schema) as Array<keyof T>) {
    const rules = schema[field];
    if (!rules) continue;

    for (const rule of rules) {
      const errorMessage = rule(data[field], data as FormValues);
      if (errorMessage) {
        errors[field] = errorMessage;
        isValid = false;
        break;
      }
    }
  }

  return { isValid, errors };
}