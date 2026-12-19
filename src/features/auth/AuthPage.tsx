import { AuthBrandPanel } from "./AuthBrandPanel";
import { AuthLayout } from "./AuthLayout";

export function AuthPage() {
  return (
    <AuthLayout brand={<AuthBrandPanel />}>
      <div className="flex flex-col items-center gap-gutter-xs rounded border border-dashed border-light-outline-variant px-gutter-md py-gutter-xl text-center">
        <p className="font-title text-title-md text-light-on-surface">
          Authentication form
        </p>
        <p className="font-body text-body-md text-light-on-surface-variant">
          The sign-in and create-account forms will appear here in Batch 2.
        </p>
      </div>
    </AuthLayout>
  );
}
