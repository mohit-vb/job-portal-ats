import { Construction } from "lucide-react";

import PageContainer from "../layout/PageContainer";
import PageHeader from "../layout/PageHeader";

import EmptyState from "./EmptyState";

interface ScreenPlaceholderProps {
  title: string;
  /** File name of the Stitch export this route will be built from, if one exists. */
  design?: string;
}

export default function ScreenPlaceholder({
  title,
  design,
}: ScreenPlaceholderProps) {
  return (
    <PageContainer>
      <PageHeader title={title} />
      <EmptyState
        icon={Construction}
        title="Screen not implemented"
        description={`This screen is not yet implemented. The design file for this route is: ${design || "not specified"}`}
      />
    </PageContainer>
  );
}
