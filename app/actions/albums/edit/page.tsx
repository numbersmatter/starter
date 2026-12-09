import { css } from "remix/component";
import type { Handle } from "remix/component";

import { AlbumEditForm } from "./public/album-edit-form.tsx";
import { AppLayout } from "../../../ui/app-layout.tsx";
import { PageHeader } from "../../../ui/primitives.tsx";
import { Document } from "../../document.tsx";
import type { Album } from "../data.ts";

export function AlbumEditPage(handle: Handle<{ album: Album }>) {
  return () => {
    let { album } = handle.props;

    return (
      <Document title={`Edit ${album.title} — Albums`}>
        <AppLayout>
          <PageHeader title={`Edit ${album.title}`} />
          <AlbumEditForm album={ album } />
        </AppLayout>
      </Document>
    );
  };
}