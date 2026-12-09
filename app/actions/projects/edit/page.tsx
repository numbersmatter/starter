import type { Handle } from "remix/component";
import { css } from "remix/component";

import { AppLayout } from "../../../ui/app-layout.tsx";
import { PageHeader } from "../../../ui/primitives.tsx";
import { Document } from "../../document.tsx";
import { routes } from "../../../routes.ts";
import { ProjectForm, type ProjectFormValues } from "../form.tsx";

export function ProjectEditPage(
  handle: Handle<{ projectId: string; values: ProjectFormValues; error?: string }>,
) {
  return () => {
    let { projectId, values, error } = handle.props;
    return (
      <Document title="Edit project">
        <AppLayout>
          <PageHeader title="Edit project" back={{ href: routes.projects.show.href({ projectId }), label: "Back to project" }} />
          <ProjectForm values={values} submitLabel="Save changes" error={error} />
        </AppLayout>
      </Document>
    );
  };
}
