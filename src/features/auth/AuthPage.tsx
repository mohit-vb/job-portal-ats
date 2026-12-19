import { useState } from "react";
import { AuthBrandPanel } from "./AuthBrandPanel";
import { AuthLayout } from "./AuthLayout";
import { AuthTabs, type AuthMode } from "./AuthTabs";
import { RegisterForm } from "./RegisterForm";
import { SignInForm } from "./SignInForm";

export function AuthPage() {
  const [mode, setMode] = useState<AuthMode>("signin");
  return (
    <AuthLayout brand={<AuthBrandPanel />}>
      <AuthTabs
        value={mode}
        onChange={setMode}
        panels={{ signin: <SignInForm />, register: <RegisterForm /> }}
      />
    </AuthLayout>
  );
}
