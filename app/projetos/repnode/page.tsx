import type { Metadata } from "next";

import ProjectCaseLayout from "@/components/ProjectCaseLayout";
import { oficinaNodeCase, repNodeCase, vitrineNodeCase } from "@/data/product-cases";
import { caseMetadata } from "@/lib/seo";

export const metadata: Metadata = caseMetadata(repNodeCase);

export default function Page() {
  return <ProjectCaseLayout project={repNodeCase} previousProject={vitrineNodeCase} nextProject={oficinaNodeCase} />;
}
