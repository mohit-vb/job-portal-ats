import { CircleCheck, ClipboardCheck, type LucideIcon } from "lucide-react";

import { BrandMark } from "../../components/common";

type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const benefits: Benefit[] = [
  {
    icon: CircleCheck,
    title: "Real-time stage visibility",
    description:
      "Instant status updates backed by Supabase row-level security.",
  },
  {
    icon: ClipboardCheck,
    title: "Structured applicant reviews",
    description:
      "Consistent evaluation rubrics across engineering, product, and ops.",
  },
];

export function AuthBrandPanel() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-gutter-xl">
      <div className="flex flex-col gap-gutter-xl">
        <BrandMark label="Kestrel ATS" />

        <div className="flex max-w-md flex-col gap-gutter-md">
          <h1 className="font-headline text-display-lg-mobile text-balance text-light-on-surface lg:text-display-lg">
            Hiring pipelines built for clarity.
          </h1>
          <p className="font-body text-body-lg text-pretty text-light-on-surface-variant">
            One workspace for candidates tracking applications and hiring teams
            managing structured interviews, scorecards, and offers.
          </p>
        </div>

        <ul className="grid max-w-md grid-cols-1 gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
          {benefits.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex items-start gap-gutter-sm">
              <Icon
                className="mt-0.5 size-5 shrink-0 text-light-primary"
                aria-hidden="true"
              />
              <div>
                <p className="font-body text-title-sm text-light-on-surface">
                  {title}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="font-body text-body-sm text-light-on-surface-variant">
        Trusted by 420+ commercial recruiting teams · SOC 2 Type II
      </p>
    </div>
  );
}
