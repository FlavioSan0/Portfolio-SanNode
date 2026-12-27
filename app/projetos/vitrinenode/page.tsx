import type { Metadata } from "next";

import ProjectCaseLayout from "@/components/ProjectCaseLayout";
import { agendaNodeCase, repNodeCase, vitrineNodeCase } from "@/data/product-cases";
import { caseMetadata } from "@/lib/seo";

export const metadata: Metadata = caseMetadata(vitrineNodeCase);

export default function Page() {
  return <ProjectCaseLayout project={vitrineNodeCase} previousProject={agendaNodeCase} nextProject={repNodeCase} />;
}
