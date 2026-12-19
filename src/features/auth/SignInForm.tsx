import { useRef, useState, type SubmitEvent } from "react";
import { CircleUser, IdCard, Lock, Mail } from "lucide-react";

import { Button } from "../../components/ui";
import { AuthField, PasswordField } from "./AuthField";
import {
  hasErrors,
  validateEmail,
  validateRequired,
  type FieldErrors,
} from "./validation";

export type SignInValues = {
  email: string;
  password: string;
  keepSignedIn: boolean;
};

type SignInErrors = FieldErrors<"email" | "password">;

type SignInFormProps = {
  /** Called with the validated values. Not wired to anything yet. */
  onSubmit?: (values: SignInValues) => void;
};

const initialValues: SignInValues = {
  email: "",
  password: "",
  keepSignedIn: true,
};

function validate(values: SignInValues): SignInErrors {
  return {
    email: validateEmail(values.email),
    password: validateRequired(values.password, "Enter your password."),
  };
}

export function SignInForm({ onSubmit }: SignInFormProps) {
  const [values, setValues] = useState<SignInValues>(initialValues);
  const [errors, setErrors] = useState<SignInErrors>({});
  // After the first submit attempt, errors update live as the user types.
  const [submitted, setSubmitted] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  function update<Field extends keyof SignInValues>(
    field: Field,
    value: SignInValues[Field],
  ) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (submitted) setErrors(validate(next));
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setSubmitted(true);
    setErrors(nextErrors);

    if (hasErrors(nextErrors)) {
      (nextErrors.email ? emailRef : passwordRef).current?.focus();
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
          Sign in to your workspace
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Enter your credentials to access your candidate or employer portal.
        </p>
      </div>

      <AuthField
        ref={emailRef}
        label="Work or personal email"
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
        label="Password"
        autoComplete="current-password"
        icon={Lock}
        value={values.password}
        onChange={(event) => update("password", event.target.value)}
        error={errors.password}
        labelAside={
          <Button variant="link" size="inline">
            Forgot password?
          </Button>
        }
      />

      <label className="flex cursor-pointer items-center gap-gutter-sm">
        <input
          type="checkbox"
          checked={values.keepSignedIn}
          onChange={(event) => update("keepSignedIn", event.target.checked)}
          className="size-4 cursor-pointer accent-light-primary focus-visible:outline  focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        />
        <span className="font-body text-body-sm text-light-on-surface-variant">
          Keep me signed in for 30 days
        </span>
      </label>

      <Button type="submit" className="w-full">
        Sign in to Kestrel
      </Button>

      <div className="flex items-center gap-gutter-sm py-gutter-xs">
        <div className="grow border-t border-light-outline-variant" />
        <span className="font-body text-body-sm text-light-on-surface-variant">
          or continue with
        </span>
        <div className="grow border-t border-light-outline-variant" />
      </div>

      <div className="grid grid-cols-2 gap-gutter-sm">
        <Button variant="outline" className="text-label-md">
          <CircleUser aria-hidden="true" />
          Google SSO
        </Button>
        <Button variant="outline" className="text-label-md">
          <IdCard aria-hidden="true" />
          SAML / Okta
        </Button>
      </div>
    </form>
  );
}
