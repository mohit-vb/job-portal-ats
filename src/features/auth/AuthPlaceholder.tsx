import { Link } from "react-router";

import { BrandMark } from "../../components/common";
import { Card, Button } from "../../components/ui";
import { roleConfig } from "../../lib/navigations";
import type { Role } from "../../types/shell";

const roles = Object.keys(roleConfig) as Role[];

/**
 * Temporary /login page until screen 01 is built.
 * Gives reviewers a way to open the shell as each role.
 */
export function AuthPlaceholder() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-light-surface p-gutter-lg">
      <Card className="flex w-full max-w-md flex-col gap-gutter-lg p-gutter-xl">
        <BrandMark label="Kestrel ATS" />
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-md text-light-on-surface">
            Preview the app shell
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            The sign-in screen is built in a later step. Open the workspace as:
          </p>
        </div>
        <div className="flex flex-col gap-gutter-sm">
          {roles.map((role) => (
            <Button key={role} asChild variant="outline">
              <Link to={roleConfig[role].home}>{roleConfig[role].label}</Link>
            </Button>
          ))}
        </div>
      </Card>
    </div>
  );
}
