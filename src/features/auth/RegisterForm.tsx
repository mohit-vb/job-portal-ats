import { useRef, useState, type FormEvent } from "react";
import { Mail } from "lucide-react";

import { Button } from "../../components/ui";
import { AuthField, PasswordField } from "./AuthField";
import {
  hasErrors,
  validateEmail,
  validateNewPassword,
  validateRequired,
  type FieldErrors,
} from "./validation";

export type AccountRole = "candidate" | "employer";

export type RegisterValues = {
  fullName: string;
  email: string;
  password: string;
  role: AccountRole;
};

type RegisterErrors = FieldErrors<"fullName" | "email" | "password">;

type RegisterFormProps = {
  /** Called with the validated values. Not wired to anything yet. */
  onSubmit?: (values: RegisterValues) => void;
};

const roleOptions: { value: AccountRole; label: string }[] = [
  { value: "candidate", label: "Candidate" },
  { value: "employer", label: "Employer / Team" },
];

const initialValues: RegisterValues = {
  fullName: "",
  email: "",
  password: "",
  role: "candidate",
};

function validate(values: RegisterValues): RegisterErrors {
  return {
    fullName: validateRequired(values.fullName, "Enter your full name."),
    email: validateEmail(values.email),
    password: validateNewPassword(values.password),
  };
}

export function RegisterForm({ onSubmit }: RegisterFormProps) {
  const [values, setValues] = useState<RegisterValues>(initialValues);
  const [errors, setErrors] = useState<RegisterErrors>({});
  // After the first submit attempt, errors update live as the user types.
  const [submitted, setSubmitted] = useState(false);

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  function update<Field extends keyof RegisterValues>(
    field: Field,
    value: RegisterValues[Field],
  ) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (submitted) setErrors(validate(next));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setSubmitted(true);
    setErrors(nextErrors);

    if (hasErrors(nextErrors)) {
      // Focus the first invalid field, in visual order.
      const firstInvalid = nextErrors.fullName
        ? fullNameRef
        : nextErrors.email
          ? emailRef
          : passwordRef;
      firstInvalid.current?.focus();
      return;
    }
    onSubmit?.(values);
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-gutter-md"
    >
      <div className="flex flex-col gap-gutter-xs">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Create your Kestrel account
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Select your account type to configure your workspace.
        </p>
      </div>

      <fieldset className="flex flex-col gap-gutter-xs">
        <legend className="mb-gutter-xs font-label text-label-md text-light-on-surface">
          Account role
        </legend>
        <div className="grid grid-cols-2 gap-gutter-sm">
          {roleOptions.map(({ value, label }) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-gutter-sm rounded border border-light-outline-variant p-gutter-sm hover:bg-light-surface-container-low has-checked:border-light-primary has-checked:bg-light-secondary-container/30 has-focus-visible:outline has-focus-visible:outline-offset-2 has-focus-visible:outline-light-primary"
            >
              <input
                type="radio"
                name="role"
                value={value}
                checked={values.role === value}
                onChange={() => update("role", value)}
                className="size-4 cursor-pointer accent-light-primary focus:outline-none"
              />
              <span className="font-label text-label-md text-light-on-surface">
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <AuthField
        ref={fullNameRef}
        label="Full name"
        autoComplete="name"
        placeholder="Maya Lin"
        value={values.fullName}
        onChange={(event) => update("fullName", event.target.value)}
        error={errors.fullName}
      />

      <AuthField
        ref={emailRef}
        label="Email address"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="you@company.com"
        icon={Mail}
        value={values.email}
        onChange={(event) => update("email", event.target.value)}
        error={errors.email}
      />

      <PasswordField
        ref={passwordRef}
        label="Create password"
        autoComplete="new-password"
        placeholder="Minimum 10 characters"
        value={values.password}
        onChange={(event) => update("password", event.target.value)}
        error={errors.password}
      />

      <Button type="submit" className="w-full">
        Create account
      </Button>
    </form>
  );
}
