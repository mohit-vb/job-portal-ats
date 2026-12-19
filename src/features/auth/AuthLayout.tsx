import type { ReactNode } from "react";

import { Card } from "../../components/ui";

type AuthLayoutProps = {
  brand: ReactNode;
  children: ReactNode;
};

export function AuthLayout({ brand, children }: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
      <aside className="flex flex-col border-b border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg lg:col-span-5 lg:border-r lg:border-b-0 lg:p-gutter-xl">
        {brand}
      </aside>

      <main className="flex items-center justify-center p-gutter-lg lg:col-span-7 lg:p-gutter-xl">
        <Card className="flex w-full max-w-md flex-col gap-gutter-lg rounded-lg p-gutter-lg lg:p-gutter-xl">
          {children}
        </Card>
      </main>
    </div>
  );
}
