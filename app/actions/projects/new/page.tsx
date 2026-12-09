import type { Handle } from "remix/component";
import { css } from "remix/component";

import { AppLayout } from "../../../ui/app-layout.tsx";
import { PageHeader } from "../../../ui/primitives.tsx";
import { Document } from "../../document.tsx";
import { routes } from "../../../routes.ts";
import { ProjectForm, type ProjectFormValues } from "../form.tsx";

export function ProjectNewPage(handle: Handle<{ values: ProjectFormValues; error?: string }>) {
  return () => {
    let { values, error } = handle.props;
    return (
      <Document title="New project">
        <AppLayout>
          <PageHeader title="New project" back={{ href: routes.projects.index.href(), label: "All projects" }} />
          <ProjectForm values={values} submitLabel="Create project" error={error} />
        </AppLayout>
      </Document>
    );
  };
}
