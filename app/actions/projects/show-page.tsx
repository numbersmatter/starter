import type { Handle } from "remix/component";
import { css } from "remix/component";

import type { Project } from "../../data/tables.ts";
import { AppLayout } from "../../ui/app-layout.tsx";
import { Badge, PageHeader, buttonDanger, buttonSecondary, card } from "../../ui/primitives.tsx";
import { color } from "../../ui/theme.ts";
import { Document } from "../document.tsx";
import { routes } from "../../routes.ts";

export function ProjectShowPage(handle: Handle<{ project: Project }>) {
  return () => {
    let { project } = handle.props;
    return (
      <Document title={`${project.name} - Projects`}>
        <AppLayout>
          <PageHeader
            title={project.name}
            back={{ href: routes.projects.index.href(), label: "All projects" }}
            actions={
              <>
                <a href={routes.projects.edit.index.href({ projectId: project.id })} mix={buttonSecondary}>
                  Edit
                </a>
                <form method="post" action={routes.projects.destroy.href({ projectId: project.id })}>
                  <button type="submit" mix={buttonDanger}>
                    Delete
                  </button>
                </form>
              </>
            }
          />
          <dl
            mix={[
              card,
              css({
                margin: 0,
                display: "grid",
                "& > div": {
                  display: "grid",
                  gridTemplateColumns: "10rem 1fr",
                  gap: "1rem",
                  padding: "1rem 1.5rem",
                  "&:not(:first-child)": { borderTop: `1px solid ${color.border}` },
                },
                "& dt": { color: color.textMuted, fontSize: "0.875rem" },
                "& dd": { margin: 0, color: color.text },
              }),
            ]}
          >
            <div>
              <dt>Status</dt>
              <dd>
                <Badge status={project.status} />
              </dd>
            </div>
            <div>
              <dt>Description</dt>
              <dd>{project.description || "—"}</dd>
            </div>
            <div>
              <dt>Created</dt>
              <dd>{new Date(project.created_at).toLocaleString()}</dd>
            </div>
            <div>
              <dt>Updated</dt>
              <dd>{new Date(project.updated_at).toLocaleString()}</dd>
            </div>
          </dl>
        </AppLayout>
      </Document>
    );
  };
}
