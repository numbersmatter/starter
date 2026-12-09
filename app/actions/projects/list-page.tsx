import type { Handle } from "remix/component";
import { css } from "remix/component";

import type { Project } from "../../data/tables.ts";
import { AppLayout } from "../../ui/app-layout.tsx";
import { Badge, PageHeader, buttonPrimary, card, link } from "../../ui/primitives.tsx";
import { color } from "../../ui/theme.ts";
import { Document } from "../document.tsx";
import { routes } from "../../routes.ts";

export function ProjectListPage(handle: Handle<{ projects: Project[] }>) {
  return () => {
    let { projects } = handle.props;
    return (
      <Document title="Projects">
        <AppLayout>
          <PageHeader
            title="Projects"
            description="Everything your team is working on."
            actions={
              <a href={routes.projects.new.index.href()} mix={buttonPrimary}>
                New project
              </a>
            }
          />
          {projects.length === 0 ? (
            <div mix={[card, css({ padding: "3rem 1.5rem", textAlign: "center", color: color.textMuted })]}>
              <p mix={css({ margin: "0 0 1rem" })}>No projects yet.</p>
              <a href={routes.projects.new.index.href()} mix={link}>
                Create your first project
              </a>
            </div>
          ) : (
            <ul mix={[card, css({ listStyle: "none", margin: 0, padding: 0 })]}>
              {projects.map((project) => (
                <li
                  key={project.id}
                  mix={css({
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1rem",
                    padding: "1rem 1.5rem",
                    "&:not(:first-child)": { borderTop: `1px solid ${color.border}` },
                  })}
                >
                  <a href={routes.projects.show.href({ projectId: project.id })} mix={link}>
                    {project.name}
                  </a>
                  <Badge status={project.status} />
                </li>
              ))}
            </ul>
          )}
        </AppLayout>
      </Document>
    );
  };
}
