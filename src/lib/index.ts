
import { validateForm, ValidationSchema, ValidationErrors } from './validator';

// 1. Define your form data shape
interface RegistrationForm {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  age: number;
}

// 2. Define strict validation rules
const registrationSchema: ValidationSchema<RegistrationForm> = {
  username: [
    { required: true, message: 'Username is required.' },
    { minLength: 3, message: 'Username must be at least 3 characters.' },
    { pattern: /^[a-zA-Z0-9_]+$/, message: 'Only letters, numbers, and underscores allowed.' }
  ],
  email: [
    { required: true, message: 'Email is required.' },
    { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email address.' }
  ],
  password: [
    { required: true, message: 'Password is required.' },
    { minLength: 8, message: 'Password must be at least 8 characters.' },
    { pattern: /(?=.*[0-9])(?=.*[A-Z])/, message: 'Must contain at least one uppercase letter and one number.' }
  ],
  confirmPassword: [
    { required: true, message: 'Please confirm your password.' },
    {
      custom: (val, data) => val === data.password,
      message: 'Passwords do not match.'
    }
  ],
  age: [
    { required: true, message: 'Age is required.' },
    {
      custom: (val) => !isNaN(Number(val)) && Number(val) >= 18,
      message: 'You must be at least 18 years old.'
    }
  ]
};

// 3. Attach to HTML Form
const form = document.getElementById('registerForm') as HTMLFormElement;

form?.addEventListener('submit', (e: SubmitEvent) => {
  e.preventDefault();

  const formData = new FormData(form);
  const payload: RegistrationForm = {
    username: String(formData.get('username') || ''),
    email: String(formData.get('email') || ''),
    password: String(formData.get('password') || ''),
    confirmPassword: String(formData.get('confirmPassword') || ''),
    age: Number(formData.get('age') || 0),
  };

  const { isValid, errors } = validateForm(payload, registrationSchema);
  renderErrors(errors);

  if (isValid) {
    console.log('Form Submitted Successfully:', payload);
    // Proceed with API call...
  }
});

function renderErrors(errors: ValidationErrors<RegistrationForm>) {
  // Clear previous errors
  document.querySelectorAll('.error-msg').forEach((el) => (el.textContent = ''));

  // Display new errors
  (Object.keys(errors) as Array<keyof RegistrationForm>).forEach((field) => {
    const errorEl = document.getElementById(`error-${field}`);
    if (errorEl && errors[field]) {
      errorEl.textContent = errors[field]!;
    }
  });
}