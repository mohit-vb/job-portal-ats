import { Compass } from "lucide-react";
import { Link } from "react-router";

import { EmptyState } from "../components/common";
import { Button } from "../components/ui";

export function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-light-surface p-gutter-lg">
      <EmptyState
        className="max-w-lg"
        icon={Compass}
        title="Page not found"
        description="The page you are looking for does not exist or has moved."
        action={
          <Button asChild>
            <Link to="/login">Back to start</Link>
          </Button>
        }
      />
    </div>
  );
}
